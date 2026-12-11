import { paymentsEnabled } from "@/lib/config";

export function GET() {
  return Response.json(
    {
      paymentsEnabled: paymentsEnabled(),
      wholesaleTracking: Boolean(process.env.DATABASE_URL),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
