import { z } from "zod";
import { jsonError, readBody } from "@/lib/http";
import { recordCapture } from "@/lib/orders";
import { paymentSchema, validSignature } from "@/lib/razorpay";

const eventSchema = z.object({ event: z.string(), payload: z.unknown() });
const captureSchema = z.object({
  payment: z.object({ entity: paymentSchema }),
});

export async function POST(request: Request) {
  const body = await readBody(request, 256000).catch(() => null);
  if (
    !body ||
    !validSignature(
      body,
      request.headers.get("x-razorpay-signature") || "",
      process.env.RAZORPAY_WEBHOOK_SECRET,
    )
  ) {
    return jsonError("Invalid webhook signature.", 401);
  }
  try {
    const event = eventSchema.safeParse(JSON.parse(body.toString()));
    if (!event.success) return jsonError("Invalid webhook payload.");
    if (event.data.event !== "payment.captured")
      return Response.json({ received: true });
    const captured = captureSchema.safeParse(event.data.payload);
    if (!captured.success || captured.data.payment.entity.status !== "captured")
      return jsonError("Invalid captured payment.");
    const payment = captured.data.payment.entity;
    const result = await recordCapture(payment);
    if (result === "mismatch")
      return jsonError("Payment details did not match.", 422);
    // Razorpay accounts can receive payments from other sales channels.
    return Response.json({ received: true });
  } catch {
    return jsonError("Webhook processing is temporarily unavailable.", 503);
  }
}
