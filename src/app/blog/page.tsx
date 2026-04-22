import Image from "next/image";
import Link from "next/link";
import { getBlogPosts } from "@/lib/actions/blog";

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-10">
        <p className="section-label mb-1">Blog</p>
        <h1 className="text-3xl font-medium text-ink-900">Nutrición y rendimiento</h1>
      </div>

      {featured && (
        <Link href={`/blog/${featured.slug}`} className="card group block mb-8 hover:shadow-md transition-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-video lg:aspect-auto overflow-hidden">
              <Image src={featured.image} alt={featured.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="badge-brand mb-3 self-start">{featured.category}</span>
              <h2 className="text-2xl font-medium text-ink-900 leading-snug mb-3">{featured.title}</h2>
              <p className="text-ink-500 leading-relaxed mb-4">{featured.excerpt}</p>
              <p className="text-sm text-ink-400">
                {new Date(featured.createdAt).toLocaleDateString("es-CR", { day: "numeric", month: "short", year: "numeric" })} · {featured.readTime} lectura
              </p>
            </div>
          </div>
        </Link>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rest.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="card group hover:shadow-md transition-shadow animate-fade-up">
            <div className="relative aspect-video overflow-hidden">
              <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <span className="badge-brand mb-2 inline-block">{post.category}</span>
              <h3 className="font-medium text-ink-900 leading-snug mb-2">{post.title}</h3>
              <p className="text-sm text-ink-400 leading-relaxed mb-3">{post.excerpt}</p>
              <p className="text-xs text-ink-400">
                {new Date(post.createdAt).toLocaleDateString("es-CR", { day: "numeric", month: "short", year: "numeric" })} · {post.readTime} lectura
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
