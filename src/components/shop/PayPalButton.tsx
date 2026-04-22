"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  orderId: number;
  onSuccess: () => void;
  onError: (msg: string) => void;
}

declare global {
  interface Window {
    paypal?: any;
  }
}

/**
 * Carga el SDK de PayPal dinámicamente y renderiza el botón oficial.
 * Usa las rutas /api/pagos/paypal para crear y capturar la orden.
 */
export function PayPalButton({ orderId, onSuccess, onError }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [loading, setLoading]   = useState(true);

  // 1. Carga el SDK de PayPal una sola vez
  useEffect(() => {
    if (window.paypal) { setSdkReady(true); return; }

    const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    if (!clientId) {
      onError("PayPal no está configurado. Contacta al administrador.");
      setLoading(false);
      return;
    }

    const script    = document.createElement("script");
    script.src      = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
    script.onload   = () => { setSdkReady(true); setLoading(false); };
    script.onerror  = () => { onError("No se pudo cargar PayPal. Verifica tu conexión."); setLoading(false); };
    document.body.appendChild(script);
  }, []);

  // 2. Renderiza el botón cuando el SDK está listo
  useEffect(() => {
    if (!sdkReady || !containerRef.current || !window.paypal) return;

    containerRef.current.innerHTML = "";

    window.paypal.Buttons({
      style: { layout: "vertical", color: "gold", shape: "rect", label: "pay" },

      // Crea la orden en PayPal
      createOrder: async () => {
        const res  = await fetch("/api/pagos/paypal", {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body:    JSON.stringify({ action: "create", orderId }),
        });
        const data = await res.json();
        if (!data.paypalOrderId) throw new Error("No se pudo crear la orden de PayPal");
        return data.paypalOrderId;
      },

      // Captura el pago cuando el usuario aprueba
      onApprove: async (_data: any, actions: any) => {
        const res  = await fetch("/api/pagos/paypal", {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body:    JSON.stringify({ action: "capture", paypalOrderId: _data.orderID }),
        });
        const data = await res.json();
        if (data.success) {
          onSuccess();
        } else {
          onError("El pago fue aprobado pero no se pudo procesar. Contacta soporte.");
        }
      },

      onError: (err: any) => {
        console.error("PayPal error:", err);
        onError("Ocurrió un error con PayPal. Intenta de nuevo.");
      },

      onCancel: () => {
        onError("Cancelaste el pago. Puedes intentarlo de nuevo cuando quieras.");
      },
    }).render(containerRef.current);
  }, [sdkReady, orderId]);

  return (
    <div>
      {loading && (
        <div className="flex items-center gap-2 text-sm text-ink-400 mb-4">
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" strokeOpacity="0.3"/>
            <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
          </svg>
          Cargando PayPal...
        </div>
      )}
      <div ref={containerRef} className="w-full min-h-[48px]" />
    </div>
  );
}
