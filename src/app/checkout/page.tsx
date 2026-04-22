"use client";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { createOrder } from "@/lib/actions/orders";
import Link from "next/link";
import { PayPalButton } from "@/components/shop/PayPalButton";

type PayMethod = "pagosfacil" | "paypal" | "sinpe";
type Step = "form" | "payment" | "done";
interface FormData { name: string; email: string; phone: string; address: string; }

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal >= 60 ? 0 : 5.99;
  const total    = subtotal + shipping;
  const [method, setMethod]   = useState<PayMethod>("pagosfacil");
  const [step, setStep]       = useState<Step>("form");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError]     = useState<string | null>(null);
  const [form, setForm]       = useState<FormData>({ name:"", email:"", phone:"", address:"" });

  const payMethods = [
    { id:"pagosfacil" as PayMethod, label:"Pagos Fácil",  sub:"Tarjeta Visa / Mastercard · SINPE Móvil", icon:"🇨🇷" },
    { id:"paypal"     as PayMethod, label:"PayPal",        sub:"Tarjeta internacional o saldo PayPal",    icon:"🌐" },
    { id:"sinpe"      as PayMethod, label:"SINPE directo", sub:"Transferencia manual (confirmación 1h)",   icon:"📱" },
  ];

  if (items.length === 0 && step !== "done") return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-5xl mb-4">🛒</p>
      <h1 className="text-2xl font-medium text-ink-900 mb-3">Carrito vacío</h1>
      <Link href="/tienda" className="btn-primary">Ir a la tienda</Link>
    </div>
  );

  if (step === "done") return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h1 className="text-2xl font-medium text-ink-900 mb-2">¡Pedido confirmado!</h1>
      <p className="text-ink-500 mb-2">Pedido #{orderId}</p>
      <p className="text-ink-400 text-sm mb-8">Recibirás confirmación en <strong>{form.email}</strong>.</p>
      <Link href="/tienda" className="btn-primary">Seguir comprando</Link>
    </div>
  );

  if (step === "payment" && orderId) return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-2xl font-medium text-ink-900 mb-2">Pago con PayPal</h1>
      <p className="text-ink-400 text-sm mb-8">Pedido #{orderId} · {formatPrice(total)}</p>
      <PayPalButton orderId={orderId} onSuccess={() => { clearCart(); setStep("done"); }} onError={setError} />
      {error && <p className="mt-4 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3">{error}</p>}
      <button onClick={() => { setStep("form"); setOrderId(null); }} className="mt-6 text-sm text-ink-400 hover:text-ink-700 transition-colors">← Cambiar método</button>
    </div>
  );

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const result = await createOrder({
        customer: form,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity, unitPrice: i.product.price })),
        paymentMethod: method,
        shipping,
      });
      if (!result.success || !result.orderId) { setError(result.error ?? "Error al crear pedido."); return; }
      setOrderId(result.orderId);
      if (method === "sinpe")      { clearCart(); setStep("done"); return; }
      if (method === "pagosfacil") {
        const r = await fetch("/api/pagos/pagosfacil", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ orderId: result.orderId }) });
        const d = await r.json();
        if (d.paymentUrl) { clearCart(); window.location.href = d.paymentUrl; return; }
        setError("No se pudo conectar con Pagos Fácil.");
        return;
      }
      if (method === "paypal") setStep("payment");
    } catch { setError("Error inesperado. Intenta de nuevo."); }
    finally { setLoading(false); }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-medium text-ink-900 mb-8">Finalizar compra</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="font-medium text-ink-900 mb-4">Datos de contacto</h2>
            <form onSubmit={handleFormSubmit} id="checkout-form" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {([["name","Nombre completo","text","Juan Pérez","sm:col-span-2"],["email","Correo","email","juan@ejemplo.com",""],["phone","Teléfono","tel","+506 8888-0000",""],["address","Dirección","text","San José, Costa Rica","sm:col-span-2"]] as const).map(([id,label,type,ph,col]) => (
                <div key={id} className={col}>
                  <label className="block text-sm font-medium text-ink-700 mb-1">{label}</label>
                  <input type={type} required placeholder={ph} value={form[id]} onChange={(e)=>setForm(f=>({...f,[id]:e.target.value}))}
                    className="w-full border border-ink-200 rounded-lg px-3 py-2.5 text-sm text-ink-900 placeholder-ink-300 focus:outline-none focus:border-brand-400 transition-colors"/>
                </div>
              ))}
            </form>
          </div>

          <div className="card p-6">
            <h2 className="font-medium text-ink-900 mb-4">Método de pago</h2>
            <div className="flex flex-col gap-3">
              {payMethods.map(({id,label,sub,icon})=>(
                <button key={id} type="button" onClick={()=>setMethod(id)}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${method===id?"border-brand-500 bg-brand-50":"border-ink-100 hover:border-ink-200"}`}>
                  <span className="text-2xl w-8 text-center">{icon}</span>
                  <div className="flex-1"><p className="font-medium text-ink-900 text-sm">{label}</p><p className="text-xs text-ink-400">{sub}</p></div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${method===id?"border-brand-500":"border-ink-300"}`}>
                    {method===id&&<div className="w-2 h-2 rounded-full bg-brand-500"/>}
                  </div>
                </button>
              ))}
            </div>
            {method==="sinpe"&&(
              <div className="mt-4 p-4 bg-ink-50 rounded-xl text-sm text-ink-600">
                <p className="font-medium text-ink-900 mb-1">Instrucciones SINPE Móvil</p>
                <p>Envía <strong>{formatPrice(total)}</strong> al número <strong>8888-0000</strong> (ApexSport CR) con tu nombre en el mensaje.</p>
              </div>
            )}
          </div>

          {error&&<div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">{error}</div>}

          <button type="submit" form="checkout-form" disabled={loading}
            className="btn-primary w-full text-base py-4 flex items-center justify-center gap-2">
            {loading?(
              <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.3"/><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/></svg>Procesando...</>
            ):`Confirmar pedido — ${formatPrice(total)}`}
          </button>
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h2 className="font-medium text-ink-900 mb-4">Tu pedido</h2>
          <div className="flex flex-col gap-3 mb-4">
            {items.map(({product,quantity})=>(
              <div key={product.id} className="flex justify-between text-sm">
                <span className="text-ink-600 truncate mr-2">{product.name} ×{quantity}</span>
                <span className="font-medium text-ink-900 shrink-0">{formatPrice(product.price*quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-ink-100 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-ink-500"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-ink-500"><span>Envío</span><span>{shipping===0?"Gratis 🎉":formatPrice(shipping)}</span></div>
            {subtotal<60&&<p className="text-xs text-brand-600 bg-brand-50 rounded-lg px-3 py-2">Agrega {formatPrice(60-subtotal)} más para envío gratis</p>}
            <div className="flex justify-between font-semibold text-ink-900 text-base pt-1 border-t border-ink-100"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
