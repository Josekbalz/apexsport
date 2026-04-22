import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts } from "@/lib/actions/products";
import { getBlogPosts } from "@/lib/actions/blog";
import { ProductCard } from "@/components/shop/ProductCard";

const stats = [
  { value: "+120", label: "Productos" },
  { value: "4.9★", label: "Valoración" },
  { value: "24h",  label: "Envío CR" },
  { value: "100%", label: "Garantía" },
];

export default async function HomePage() {
  const [featured, latestPosts] = await Promise.all([
    getFeaturedProducts(3),
    getBlogPosts(3),
  ]);

  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="section-label mb-3">Suplementos deportivos · Costa Rica</p>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl leading-none text-ink-900 mb-6" style={{ fontFamily: "var(--font-display)" }}>
              ALCANZA TU<br /><span className="text-brand-600">MEJOR</span><br />VERSIÓN
            </h1>
            <p className="text-ink-500 text-lg leading-relaxed mb-8 max-w-md">
              Catálogo completo de proteínas, creatina, pre-workout, vitaminas y más.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tienda" className="btn-primary text-base">Ver catálogo completo</Link>
              <Link href="/blog" className="btn-outline text-base">Leer el blog</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 animate-fade-up stagger-2">
            {stats.map(({ value, label }) => (
              <div key={label} className="card p-6 text-center">
                <p className="text-4xl font-semibold text-ink-900" style={{ fontFamily: "var(--font-display)" }}>{value}</p>
                <p className="text-sm text-ink-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-6">
          <div><p className="section-label mb-1">Destacados</p><h2 className="text-2xl font-medium text-ink-900">Más vendidos</h2></div>
          <Link href="/tienda" className="text-sm text-brand-600 font-medium hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={{ ...p, price: Number(p.price) }} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-ink-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="section-label text-ink-400 mb-2">Explora por objetivo</p>
          <h2 className="text-3xl font-medium mb-8">¿Cuál es tu meta?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Ganar músculo", cat: "proteina",   emoji: "💪" },
              { label: "Más fuerza",    cat: "creatina",   emoji: "⚡" },
              { label: "Más energía",   cat: "preworkout", emoji: "🔋" },
              { label: "Perder peso",   cat: "perdida",    emoji: "🔥" },
              { label: "Salud general", cat: "vitaminas",  emoji: "🌿" },
            ].map(({ label, cat, emoji }) => (
              <Link key={cat} href={`/tienda?categoria=${cat}`}
                className="bg-ink-800 hover:bg-brand-600 transition-colors duration-200 rounded-xl p-5 text-center group">
                <span className="text-3xl block mb-2">{emoji}</span>
                <span className="text-sm font-medium text-ink-200 group-hover:text-white transition-colors">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-6">
          <div><p className="section-label mb-1">Del blog</p><h2 className="text-2xl font-medium text-ink-900">Últimos artículos</h2></div>
          <Link href="/blog" className="text-sm text-brand-600 font-medium hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {latestPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="card group hover:shadow-md transition-shadow">
              <div className="relative aspect-video overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <span className="badge-brand mb-2 inline-block">{post.category}</span>
                <h3 className="font-medium text-ink-900 leading-snug mb-2">{post.title}</h3>
                <p className="text-sm text-ink-400">
                  {new Date(post.createdAt).toLocaleDateString("es-CR", { day: "numeric", month: "short", year: "numeric" })} · {post.readTime} lectura
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
