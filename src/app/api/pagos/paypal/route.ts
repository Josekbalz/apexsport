import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const PAYPAL_BASE =
  process.env.NODE_ENV === "production"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

/**
 * Obtiene un access token de PayPal usando Client Credentials.
 */
async function getPayPalToken(): Promise<string> {
  const clientId     = process.env.PAYPAL_CLIENT_ID!;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET!;
  const credentials  = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const res = await fetch(`${PAYPAL_BASE}/v1/oauth2/token`, {
    method:  "POST",
    headers: {
      Authorization:  `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = await res.json();
  return data.access_token;
}

/**
 * POST /api/pagos/paypal
 * Acción: "create" → crea una orden PayPal y retorna el orderID.
 * Acción: "capture" → captura el pago y actualiza el pedido en BD.
 */
export async function POST(req: NextRequest) {
  try {
    const { action, orderId, paypalOrderId } = await req.json();
    const token = await getPayPalToken();

    // ── CREAR orden PayPal ───────────────────────────────────────────────────
    if (action === "create") {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { customer: true },
      });

      if (!order) {
        return NextResponse.json({ error: "Pedido no encontrado" }, { status: 404 });
      }

      const res = await fetch(`${PAYPAL_BASE}/v2/checkout/orders`, {
        method:  "POST",
        headers: {
          Authorization:  `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              reference_id: orderId.toString(),
              description:  `Pedido ApexSport #${orderId}`,
              amount: {
                currency_code: "USD",
                value: Number(order.total).toFixed(2),
              },
            },
          ],
          application_context: {
            brand_name:          "ApexSport",
            landing_page:        "NO_PREFERENCE",
            user_action:         "PAY_NOW",
            shipping_preference: "NO_SHIPPING",
          },
        }),
      });

      const data = await res.json();

      // Guarda el ID de PayPal en el pedido
      await prisma.order.update({
        where: { id: orderId },
        data:  { notes: `paypal_order:${data.id}` },
      });

      return NextResponse.json({ paypalOrderId: data.id });
    }

    // ── CAPTURAR pago ────────────────────────────────────────────────────────
    if (action === "capture") {
      const res = await fetch(
        `${PAYPAL_BASE}/v2/checkout/orders/${paypalOrderId}/capture`,
        {
          method:  "POST",
          headers: {
            Authorization:  `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      if (data.status === "COMPLETED") {
        // Marca el pedido como pagado en la BD
        const internalOrderId = parseInt(
          data.purchase_units?.[0]?.reference_id ?? "0"
        );

        if (internalOrderId) {
          await prisma.order.update({
            where: { id: internalOrderId },
            data: {
              paymentStatus: "paid",
              status:        "confirmed",
            },
          });
        }

        return NextResponse.json({ success: true, status: "COMPLETED" });
      }

      return NextResponse.json(
        { success: false, status: data.status },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Acción no válida" }, { status: 400 });
  } catch (error) {
    console.error("Error en /api/pagos/paypal:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
