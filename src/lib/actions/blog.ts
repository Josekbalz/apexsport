"use server";

import { prisma } from "@/lib/prisma";

// ─── Blog ────────────────────────────────────────────────────────────────────

/**
 * Obtiene todos los artículos publicados.
 */
export async function getBlogPosts(limit?: number) {
  return prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    ...(limit ? { take: limit } : {}),
  });
}

/**
 * Obtiene un artículo por su slug.
 */
export async function getBlogPostBySlug(slug: string) {
  return prisma.blogPost.findUnique({
    where: { slug, published: true },
  });
}

/**
 * Obtiene artículos relacionados (mismo category, distinto id).
 */
export async function getRelatedPosts(category: string, excludeId: number, limit = 3) {
  return prisma.blogPost.findMany({
    where: { published: true, category, NOT: { id: excludeId } },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Genera los slugs estáticos para generateStaticParams.
 */
export async function getAllBlogSlugs() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return posts.map((p) => ({ slug: p.slug }));
}
