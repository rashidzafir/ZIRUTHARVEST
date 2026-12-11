import { priceCart } from "@zirut/commerce";
import { paymentsEnabled, sameOrigin } from "@/lib/config";
import { jsonError, readBody } from "@/lib/http";
import { CheckoutConflict, orderSchema, placeOrder } from "@/lib/orders";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
  if (!paymentsEnabled())
    return jsonError("Online payment is currently unavailable.", 503);
  let input;
  let items;
  try {
    input = orderSchema.parse(JSON.parse((await readBody(request)).toString()));
    items = priceCart(input.items);
  } catch {
    return jsonError(
      "Check your cart and enter a valid Indian delivery address and mobile number.",
    );
  }
  try {
    return Response.json(await placeOrder(input, items), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof CheckoutConflict) return jsonError(error.message, 409);
    console.error(
      "Checkout order creation failed.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return jsonError("We couldn't open payment. Please try again.", 502);
  }
}
