import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const orderId = z.string().regex(/^order_[A-Za-z0-9]{1,48}$/);
const paymentId = z.string().regex(/^pay_[A-Za-z0-9]{1,48}$/);
export const callbackSchema = z.object({
  razorpay_order_id: orderId,
  razorpay_payment_id: paymentId,
  razorpay_signature: z.string().regex(/^[a-f0-9]{64}$/i),
});
export const paymentSchema = z.object({
  id: paymentId,
  order_id: orderId,
  amount: z.number().int().positive(),
  currency: z.string().length(3),
  status: z.string(),
});

export function hash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function validSignature(
  body: string | Buffer,
  signature: string,
  secret: string | undefined,
) {
  if (!secret || !/^[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = createHmac("sha256", secret).update(body).digest();
  return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

async function gateway(endpoint: string, body?: object) {
  const keys = Buffer.from(
    process.env.RAZORPAY_KEY_ID + ":" + process.env.RAZORPAY_KEY_SECRET,
  ).toString("base64");
  const response = await fetch("https://api.razorpay.com/v1/" + endpoint, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Basic " + keys,
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok)
    throw new Error("Razorpay request failed with HTTP " + response.status);
  return response.json();
}

export async function createGatewayOrder(
  amount: number,
  currency: string,
  receipt: string,
) {
  const data = z
    .object({ id: orderId, amount: z.number(), currency: z.string() })
    .parse(
      await gateway("orders", {
        amount,
        currency,
        receipt,
        partial_payment: false,
      }),
    );
  if (data.amount !== amount || data.currency !== currency)
    throw new Error("Gateway returned a different amount.");
  return data.id;
}

export async function fetchPayment(id: string) {
  return paymentSchema.parse(await gateway("payments/" + paymentId.parse(id)));
}

export async function fetchOrderPayments(id: string) {
  const response = await gateway("orders/" + orderId.parse(id) + "/payments");
  return z.object({ items: z.array(paymentSchema) }).parse(response).items;
}
