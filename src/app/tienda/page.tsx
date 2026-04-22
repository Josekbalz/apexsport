import { getProducts } from "@/lib/actions/products";
import { TiendaClient } from "./TiendaClient";

export default async function TiendaPage({
  searchParams,
}: {
  searchParams: { categoria?: string };
}) {
  const products = await getProducts();
  const serialized = products.map((p) => ({ ...p, price: Number(p.price) }));
  return <TiendaClient products={serialized} initialCategory={searchParams.categoria || "todos"} />;
}
