import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/pagos/webhook
 * Recibe notificaciones de pago de Pagos Fácil y PayPal.
 * Actualiza el estado del pedido en la base de datos.
 *
 * IMPORTANTE: En producción verifica la firma del webhook
 * con el secreto provisto por cada pasarela.
 */
export async function POST(req: NextRequest) {
  try {
    const body      = await req.json();
    const source    = req.headers.get("x-payment-source") ?? "unknown";

    console.log(`Webhook recibido de: ${source}`, body);

    // ── Pagos Fácil ───────────────────────────────────────────────────────────
    if (source === "pagosfacil" || body.merchant_order_id) {
      const orderId = parseInt(body.merchant_order_id);
      const status  = body.status; // "approved" | "rejected" | "pending"

      if (!orderId || isNaN(orderId)) {
        return NextResponse.json({ error: "order_id inválido" }, { status: 400 });
      }

      await prisma.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: status === "approved" ? "paid"   : "failed",
          status:        status === "approved" ? "confirmed" : "pending",
        },
      });

      return NextResponse.json({ received: true });
    }

    // ── PayPal ────────────────────────────────────────────────────────────────
    if (body.event_type) {
      if (body.event_type === "PAYMENT.CAPTURE.COMPLETED") {
        const referenceId = body.resource?.purchase_units?.[0]?.reference_id;
        const orderId     = parseInt(referenceId ?? "0");

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: { paymentStatus: "paid", status: "confirmed" },
          });
        }
      }

      if (body.event_type === "PAYMENT.CAPTURE.DENIED") {
        const referenceId = body.resource?.purchase_units?.[0]?.reference_id;
        const orderId     = parseInt(referenceId ?? "0");

        if (orderId) {
          await prisma.order.update({
            where: { id: orderId },
            data: { paymentStatus: "failed" },
          });
        }
      }

      return NextResponse.json({ received: true });
    }

    return NextResponse.json({ received: true, note: "evento no manejado" });
  } catch (error) {
    console.error("Error en webhook:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
