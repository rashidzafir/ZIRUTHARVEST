import { z } from "zod";
import { paymentsEnabled, sameOrigin } from "@/lib/config";
import { jsonError, readBody } from "@/lib/http";
import { findOrder, recordCapture, referenceSchema } from "@/lib/orders";
import { callbackSchema, fetchPayment, validSignature } from "@/lib/razorpay";

const inputSchema = callbackSchema.extend({ reference: referenceSchema });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
  if (!paymentsEnabled())
    return jsonError("Online payment is currently unavailable.", 503);
  const body = await readBody(request)
    .then((buffer) => JSON.parse(buffer.toString()) as unknown)
    .catch(() => null);
  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid payment confirmation.");
  const data: z.infer<typeof inputSchema> = parsed.data;
  try {
    const order = await findOrder(data.reference);
    if (
      !order?.razorpay_order_id ||
      order.razorpay_order_id !== data.razorpay_order_id ||
      !validSignature(
        order.razorpay_order_id + "|" + data.razorpay_payment_id,
        data.razorpay_signature,
        process.env.RAZORPAY_KEY_SECRET,
      )
    ) {
      return jsonError("Payment signature could not be verified.", 422);
    }
    if (
      order.payment_status === "paid" &&
      order.razorpay_payment_id === data.razorpay_payment_id
    ) {
      return Response.json({ status: "paid" });
    }
    const payment = await fetchPayment(data.razorpay_payment_id);
    if (
      payment.id !== data.razorpay_payment_id ||
      payment.order_id !== order.razorpay_order_id ||
      payment.amount !== order.amount ||
      payment.currency !== order.currency
    )
      return jsonError("Payment details did not match.", 422);
    if (payment.status !== "captured")
      return Response.json({ status: "pending" }, { status: 202 });
    if ((await recordCapture(payment)) !== "paid")
      return jsonError("Payment details did not match.", 422);
    return Response.json({ status: "paid" });
  } catch {
    return jsonError("Payment confirmation is temporarily unavailable.", 502);
  }
}
