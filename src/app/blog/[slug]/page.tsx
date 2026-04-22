import Image from "next/image";
import Link from "next/link";
import { getBlogPostBySlug, getRelatedPosts, getAllBlogSlugs } from "@/lib/actions/blog";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllBlogSlugs();
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.category, post.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-ink-400 mb-8">
        <Link href="/blog" className="hover:text-ink-900 transition-colors">Blog</Link>
        <span>/</span>
        <span className="text-ink-600 truncate max-w-xs">{post.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <article className="lg:col-span-2">
          <span className="badge-brand mb-4 inline-block">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl font-medium text-ink-900 leading-snug mb-4">{post.title}</h1>
          <p className="text-sm text-ink-400 mb-8">
            {new Date(post.createdAt).toLocaleDateString("es-CR", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime} de lectura
          </p>

          <div className="relative aspect-video rounded-2xl overflow-hidden mb-10">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>

          <div className="text-ink-700 leading-relaxed space-y-4 whitespace-pre-line">
            <p className="text-lg text-ink-600">{post.excerpt}</p>
            <p>{post.content}</p>
          </div>

          <div className="mt-12 pt-8 border-t border-ink-100">
            <Link href="/blog" className="btn-outline text-sm">← Volver al blog</Link>
          </div>
        </article>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-ink-400 uppercase tracking-widest mb-4">Más artículos</h3>
              <div className="flex flex-col gap-4">
                {related.map((p) => (
                  <Link key={p.id} href={`/blog/${p.slug}`} className="flex gap-3 group">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-ink-50">
                      <Image src={p.image} alt={p.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-900 leading-snug group-hover:text-brand-600 transition-colors">{p.title}</p>
                      <p className="text-xs text-ink-400 mt-1">{p.readTime} lectura</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="card p-5 bg-brand-50 border-brand-100">
              <p className="font-medium text-ink-900 mb-2">¿Listo para empezar?</p>
              <p className="text-sm text-ink-500 mb-4">Explora nuestro catálogo completo.</p>
              <Link href="/tienda" className="btn-primary text-sm block text-center">Ver tienda</Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
