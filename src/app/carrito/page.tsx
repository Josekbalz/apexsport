"use client";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal >= 60 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h1 className="text-2xl font-medium text-ink-900 mb-2">Tu carrito está vacío</h1>
        <p className="text-ink-400 mb-8">Agrega productos desde la tienda para comenzar.</p>
        <Link href="/tienda" className="btn-primary">Explorar tienda</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-medium text-ink-900 mb-8">Tu carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="card flex gap-4 p-4">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-ink-50 shrink-0">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-brand-600 font-medium mb-0.5">{product.categoryLabel}</p>
                <h3 className="font-medium text-ink-900 truncate">{product.name}</h3>
                <p className="text-sm text-ink-400 mt-0.5">{formatPrice(product.price)} c/u</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-ink-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="px-3 py-1.5 text-ink-600 hover:bg-ink-50 transition-colors text-lg leading-none"
                    >−</button>
                    <span className="px-3 py-1.5 text-sm font-medium text-ink-900 border-x border-ink-200">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="px-3 py-1.5 text-ink-600 hover:bg-ink-50 transition-colors text-lg leading-none"
                    >+</button>
                  </div>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-sm text-ink-400 hover:text-red-500 transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-ink-900">{formatPrice(product.price * quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="font-medium text-ink-900 mb-4">Resumen del pedido</h2>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>Envío</span>
                <span>{shipping === 0 ? "Gratis 🎉" : formatPrice(shipping)}</span>
              </div>
              {subtotal < 60 && (
                <p className="text-xs text-brand-600 bg-brand-50 rounded-lg px-3 py-2">
                  Agrega {formatPrice(60 - subtotal)} más para envío gratis
                </p>
              )}
              <div className="border-t border-ink-100 pt-3 flex justify-between font-semibold text-ink-900 text-base">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <Link href="/checkout" className="btn-primary text-center text-base py-3.5">
                Finalizar compra
              </Link>
              <Link href="/tienda" className="btn-outline text-center text-sm py-3">
                Seguir comprando
              </Link>
            </div>

            <p className="text-xs text-ink-400 text-center mt-4">
              Pago seguro con Pagos Fácil · PayPal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
