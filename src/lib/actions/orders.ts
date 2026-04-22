"use server";

import { prisma } from "@/lib/prisma";
import { PaymentMethod } from "@prisma/client";
import { decrementStock } from "./products";

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface CreateOrderInput {
  customer: {
    name: string;
    email: string;
    phone?: string;
    address?: string;
  };
  items: {
    productId: number;
    quantity: number;
    unitPrice: number;
  }[];
  paymentMethod: PaymentMethod;
  shipping: number;
}

export interface OrderResult {
  success: boolean;
  orderId?: number;
  error?: string;
}

// ─── Crear pedido ─────────────────────────────────────────────────────────────

/**
 * Crea un pedido completo en una transacción:
 * 1. Crea o busca el cliente por email.
 * 2. Descuenta el stock de cada producto.
 * 3. Crea el pedido con sus items.
 */
export async function createOrder(input: CreateOrderInput): Promise<OrderResult> {
  try {
    const subtotal = input.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const total = subtotal + input.shipping;

    const order = await prisma.$transaction(async (tx) => {
      // 1. Busca o crea el cliente
      const customer = await tx.customer.upsert({
        where: { email: input.customer.email },
        update: {
          name: input.customer.name,
          phone: input.customer.phone,
          address: input.customer.address,
        },
        create: {
          name: input.customer.name,
          email: input.customer.email,
          phone: input.customer.phone,
          address: input.customer.address,
        },
      });

      // 2. Verifica y descuenta stock fuera de la transacción
      for (const item of input.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });
        if (!product || product.stock < item.quantity) {
          throw new Error(
            `Stock insuficiente para el producto ID ${item.productId}`
          );
        }
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // 3. Crea el pedido
      const newOrder = await tx.order.create({
        data: {
          customerId: customer.id,
          paymentMethod: input.paymentMethod,
          subtotal,
          shipping: input.shipping,
          total,
          items: {
            create: input.items.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.unitPrice * item.quantity,
            })),
          },
        },
      });

      return newOrder;
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("Error creando pedido:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Error desconocido al crear el pedido",
    };
  }
}

// ─── Consultas de pedidos ─────────────────────────────────────────────────────

/**
 * Obtiene un pedido por ID con todos sus datos.
 */
export async function getOrderById(id: number) {
  return prisma.order.findUnique({
    where: { id },
    include: {
      customer: true,
      items: { include: { product: true } },
    },
  });
}

/**
 * Obtiene todos los pedidos de un cliente por email.
 */
export async function getOrdersByEmail(email: string) {
  return prisma.order.findMany({
    where: { customer: { email } },
    include: {
      items: { include: { product: { select: { name: true, image: true } } } },
    },
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Resumen de pedidos para el panel de administración.
 */
export async function getOrdersSummary() {
  const [total, pending, revenue] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { status: "pending" } }),
    prisma.order.aggregate({
      where: { paymentStatus: "paid" },
      _sum: { total: true },
    }),
  ]);

  return {
    totalOrders: total,
    pendingOrders: pending,
    totalRevenue: revenue._sum.total ?? 0,
  };
}
