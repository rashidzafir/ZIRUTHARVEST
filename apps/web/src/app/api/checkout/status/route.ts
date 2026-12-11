import { paymentsEnabled, sameOrigin } from "@/lib/config";
import { jsonError, readBody } from "@/lib/http";
import { findOrder, recordCapture, referenceSchema } from "@/lib/orders";
import { fetchOrderPayments } from "@/lib/razorpay";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
  if (!paymentsEnabled())
    return jsonError("Online payment is currently unavailable.", 503);
  const body = await readBody(request, 500)
    .then((buffer) => JSON.parse(buffer.toString()))
    .catch(() => null);
  const reference = referenceSchema.safeParse(body?.reference);
  if (!reference.success) return jsonError("Invalid order reference.");
  try {
    const order = await findOrder(reference.data);
    if (!order) return jsonError("Order was not found.", 404);
    let status: "paid" | "pending" | "confirming" = order.payment_status;
    if (status === "pending" && order.razorpay_order_id) {
      const payments = await fetchOrderPayments(order.razorpay_order_id);
      const matches = payments.filter(
        (payment) =>
          payment.order_id === order.razorpay_order_id &&
          payment.amount === order.amount &&
          payment.currency === order.currency,
      );
      const captured = matches.find((payment) => payment.status === "captured");
      if (captured && (await recordCapture(captured)) === "paid")
        status = "paid";
      else if (
        captured ||
        matches.some((payment) => payment.status === "authorized")
      )
        status = "confirming";
    }
    return Response.json(
      { status },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return jsonError("Order status is temporarily unavailable.", 503);
  }
}
