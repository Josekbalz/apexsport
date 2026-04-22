"use client";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <Link
      href={`/tienda/${product.slug}`}
      className={`card group flex flex-col hover:shadow-md transition-shadow duration-200 animate-fade-up stagger-${Math.min(index + 1, 6)}`}
    >
      {/* Image */}
      <div className="relative aspect-square bg-ink-50 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 badge-brand text-[11px]">{product.badge}</span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <p className="text-[11px] font-medium text-brand-600 uppercase tracking-wide mb-1">
            {product.categoryLabel}
          </p>
          <h3 className="font-medium text-ink-900 leading-snug">{product.name}</h3>
          <p className="text-sm text-ink-400 mt-1 leading-relaxed">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-ink-50">
          <span className="font-semibold text-ink-900 text-lg">{formatPrice(product.price)}</span>
          <button
            onClick={handleAdd}
            className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-all duration-200 ${
              added
                ? "bg-brand-600 text-white scale-95"
                : "bg-ink-900 text-white hover:bg-ink-700 active:scale-95"
            }`}
          >
            {added ? "✓ Añadido" : "+ Añadir"}
          </button>
        </div>
      </div>
    </Link>
  );
}
