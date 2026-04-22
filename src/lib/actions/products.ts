"use server";

import { prisma } from "@/lib/prisma";
import { Category } from "@prisma/client";

// ─── Tipos de retorno ─────────────────────────────────────────────────────────

export type ProductWithDecimal = Awaited<ReturnType<typeof getProducts>>[number];

// ─── Productos ────────────────────────────────────────────────────────────────

/**
 * Obtiene todos los productos activos, con filtro opcional por categoría.
 */
export async function getProducts(category?: string) {
  return prisma.product.findMany({
    where: {
      active: true,
      ...(category && category !== "todos"
        ? { category: category as Category }
        : {}),
    },
    orderBy: [{ badge: "asc" }, { name: "asc" }],
  });
}

/**
 * Obtiene un producto por su slug.
 */
export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug, active: true },
  });
}

/**
 * Obtiene productos relacionados (misma categoría, distinto id).
 */
export async function getRelatedProducts(
  category: Category,
  excludeId: number,
  limit = 3
) {
  return prisma.product.findMany({
    where: { category, active: true, NOT: { id: excludeId } },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Obtiene los productos con badge para la sección "Destacados" del home.
 */
export async function getFeaturedProducts(limit = 3) {
  return prisma.product.findMany({
    where: { active: true, badge: { not: null } },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Reduce el stock de un producto. Lanza error si no hay suficiente stock.
 */
export async function decrementStock(productId: number, quantity: number) {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.stock < quantity) {
    throw new Error(`Stock insuficiente para el producto ${productId}`);
  }
  return prisma.product.update({
    where: { id: productId },
    data: { stock: { decrement: quantity } },
  });
}
