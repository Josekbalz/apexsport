import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/pagos/pagosfacil
 * Crea una sesión de pago en Pagos Fácil y retorna la URL de redirección.
 *
 * Documentación oficial: https://pagosfacil.cr/developers
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ error: "orderId requerido" }, { status: 400 });
    }

    // Carga el pedido con sus items
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        customer: true,
        items: { include: { product: true } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
    }

    const apiKey     = process.env.PAGOSFACIL_API_KEY!;
    const merchantId = process.env.PAGOSFACIL_MERCHANT_ID!;
    const appUrl     = process.env.NEXT_PUBLIC_APP_URL!;

    // Construye el payload para la API de Pagos Fácil
    const payload = {
      merchant_id:  merchantId,
      order_id:     order.id.toString(),
      amount:       Number(order.total).toFixed(2),
      currency:     "USD",
      description:  `Pedido ApexSport #${order.id}`,
      customer: {
        name:  order.customer.name,
        email: order.customer.email,
        phone: order.customer.phone ?? "",
      },
      redirect_url: `${appUrl}/checkout/confirmacion?orden=${order.id}`,
      webhook_url:  `${appUrl}/api/pagos/webhook`,
      items: order.items.map((item) => ({
        name:      item.product.name,
        quantity:  item.quantity,
        unit_price: Number(item.unitPrice).toFixed(2),
      })),
    };

    // Llama a la API de Pagos Fácil
    const pfRes = await fetch("https://api.pagosfacil.cr/v1/payments", {
      method:  "POST",
      headers: {
        "Content-Type":  "application/json",
        Authorization:   `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!pfRes.ok) {
      const err = await pfRes.text();
      console.error("Pagos Fácil error:", err);
      return NextResponse.json(
        { error: "Error al crear sesión de pago" },
        { status: 502 }
      );
    }

    const pfData = await pfRes.json();

    // Guarda el ID de transacción externo en el pedido
    await prisma.order.update({
      where: { id: order.id },
      data:  { notes: `pagosfacil_session:${pfData.session_id}` },
    });

    return NextResponse.json({ paymentUrl: pfData.payment_url });
  } catch (error) {
    console.error("Error en /api/pagos/pagosfacil:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
