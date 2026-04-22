"use client";
import { useState, useMemo } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import type { Product } from "@/types";

interface Props {
  products: Product[];
  initialCategory: string;
}

export function TiendaClient({ products, initialCategory }: Props) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchesCat = activeCategory === "todos" || p.category === activeCategory;
        const matchesSearch =
          search === "" ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.categoryLabel.toLowerCase().includes(search.toLowerCase());
        return matchesCat && matchesSearch;
      }),
    [products, activeCategory, search]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="section-label mb-1">Catálogo</p>
        <h1 className="text-3xl font-medium text-ink-900">Todos los productos</h1>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <div className="relative sm:ml-auto">
          <input
            type="text"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-4 pr-4 py-2 rounded-lg border border-ink-200 text-sm bg-white text-ink-900 placeholder-ink-400 focus:outline-none focus:border-brand-400 w-full sm:w-56 transition-colors"
          />
        </div>
      </div>
      <p className="text-sm text-ink-400 mb-5">
        {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
      </p>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      ) : (
        <div className="text-center py-24 text-ink-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium">No se encontraron productos</p>
          <p className="text-sm mt-1">Intenta con otro término o categoría</p>
        </div>
      )}
    </div>
  );
}
