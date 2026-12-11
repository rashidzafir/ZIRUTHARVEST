import "server-only";
import { currency, priceCart } from "@zirut/commerce";
import {
  getPool,
  transaction,
  type OrderRow,
  type ResultSetHeader,
} from "@zirut/db";
import { z } from "zod";
import { createGatewayOrder, hash, paymentSchema } from "./razorpay";

export const referenceSchema = z.uuid({ version: "v4" });
const field = (max: number) => z.string().trim().min(1).max(max);
export const orderSchema = z.object({
  reference: referenceSchema,
  items: z
    .array(
      z.object({
        productId: field(80),
        size: field(40),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .min(1)
    .max(50),
  customer: z.object({
    name: field(100),
    email: z.email().max(150),
    phone: z.string().regex(/^(?:\+?91)?[6-9]\d{9}$/),
    address: field(500),
    city: field(100),
    state: field(100),
    pincode: z.string().regex(/^[1-9]\d{5}$/),
  }),
});

export class CheckoutConflict extends Error {}

export async function placeOrder(
  order: z.infer<typeof orderSchema>,
  items: ReturnType<typeof priceCart>,
) {
  const amount = items.reduce(
    (sum, item) => sum + item.quantity * item.unitAmount,
    0,
  );
  const requestHash = hash(JSON.stringify({ items, customer: order.customer }));
  return transaction(async (connection) => {
    await connection.execute(
      "INSERT INTO orders (id, request_hash, amount, currency, customer, items) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = id",
      [
        order.reference,
        requestHash,
        amount,
        currency,
        JSON.stringify(order.customer),
        JSON.stringify(items),
      ],
    );
    const [rows] = await connection.execute<OrderRow[]>(
      "SELECT * FROM orders WHERE id = ? FOR UPDATE",
      [order.reference],
    );
    const saved = rows[0];
    if (saved.request_hash !== requestHash)
      throw new CheckoutConflict(
        "Order details have changed. Start a new checkout.",
      );
    if (saved.payment_status === "paid")
      return { status: "paid", reference: saved.id } as const;
    const orderId =
      saved.razorpay_order_id ||
      (await createGatewayOrder(saved.amount, saved.currency, saved.id));
    if (!saved.razorpay_order_id)
      await connection.execute(
        "UPDATE orders SET razorpay_order_id = ? WHERE id = ?",
        [orderId, saved.id],
      );
    return {
      status: "pending",
      reference: saved.id,
      orderId,
      amount: saved.amount,
      currency: saved.currency,
      keyId: process.env.RAZORPAY_KEY_ID!,
    } as const;
  });
}

export async function findOrder(reference: string) {
  const [rows] = await getPool().execute<OrderRow[]>(
    "SELECT * FROM orders WHERE id = ?",
    [reference],
  );
  return rows[0];
}

export async function recordCapture(payment: z.infer<typeof paymentSchema>) {
  return transaction(async (connection) => {
    const [rows] = await connection.execute<OrderRow[]>(
      "SELECT * FROM orders WHERE razorpay_order_id = ? FOR UPDATE",
      [payment.order_id],
    );
    const order = rows[0];
    if (!order) return "unknown";
    if (
      order.amount !== payment.amount ||
      order.currency !== payment.currency ||
      payment.status !== "captured" ||
      (order.razorpay_payment_id && order.razorpay_payment_id !== payment.id)
    )
      return "mismatch";
    if (order.payment_status === "paid") return "paid";
    await connection.execute<ResultSetHeader>(
      "UPDATE orders SET payment_status = 'paid', razorpay_payment_id = ?, paid_at = CURRENT_TIMESTAMP WHERE id = ?",
      [payment.id, order.id],
    );
    return "paid";
  });
}
