import { getProductBySlug, getRelatedProducts } from "@/lib/actions/products";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "./ProductDetailClient";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category, product.id);

  return (
    <ProductDetailClient
      product={{ ...product, price: Number(product.price) }}
      related={related.map((p) => ({ ...p, price: Number(p.price) }))}
    />
  );
}
