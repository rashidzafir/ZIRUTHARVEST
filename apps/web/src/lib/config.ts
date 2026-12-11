export function paymentsEnabled() {
  return Boolean(
    process.env.DATABASE_URL &&
    process.env.RAZORPAY_KEY_ID &&
    process.env.RAZORPAY_KEY_SECRET &&
    process.env.RAZORPAY_WEBHOOK_SECRET,
  );
}

export function siteUrl() {
  return new URL(process.env.SITE_URL || "https://www.zirutharvest.com");
}

export function sameOrigin(request: Request) {
  const allowed =
    process.env.SITE_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : undefined);
  return Boolean(
    allowed && request.headers.get("origin") === new URL(allowed).origin,
  );
}
