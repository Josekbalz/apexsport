"use client";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Product } from "@/types";

interface Props {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-ink-400 mb-8">
        <Link href="/tienda" className="hover:text-ink-900 transition-colors">Tienda</Link>
        <span>/</span>
        <span className="text-ink-600">{product.name}</span>
      </nav>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-ink-50">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
          {product.badge && (
            <span className="absolute top-4 left-4 badge-brand">{product.badge}</span>
          )}
        </div>
        <div className="flex flex-col justify-center gap-6">
          <div>
            <p className="text-sm font-medium text-brand-600 uppercase tracking-wide mb-2">{product.categoryLabel}</p>
            <h1 className="text-3xl font-medium text-ink-900 mb-3">{product.name}</h1>
            <p className="text-ink-500 leading-relaxed">{product.details}</p>
          </div>
          <div className="flex items-center gap-4 py-4 border-y border-ink-100">
            <span className="text-4xl font-semibold text-ink-900">{formatPrice(product.price)}</span>
            <span className="text-sm text-brand-600 font-medium">En stock ({product.stock} unidades)</span>
          </div>
          <button onClick={handleAdd} className="btn-primary w-full text-center text-base py-4">
            {added ? "Agregado al carrito" : "Agregar al carrito"}
          </button>
          <p className="text-xs text-ink-400 text-center">Envio a toda Costa Rica · Entrega en 24-48h</p>
        </div>
      </div>
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-medium text-ink-900 mb-5">También te puede interesar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}
    </div>
  );
}
