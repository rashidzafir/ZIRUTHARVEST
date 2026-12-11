import { bulkMinimum, bulkRates, flavours, roastedRate } from "@zirut/commerce";
import { getPool } from "@zirut/db";
import { z } from "zod";
import { sameOrigin } from "@/lib/config";
import { jsonError, readBody } from "@/lib/http";

const schema = z.object({
  reference: z.uuid({ version: "v4" }),
  name: z.string().trim().min(1).max(80),
  phone: z.string().regex(/^\d{10}$/),
  quantity: z.number().int().max(100000),
  notes: z.string().trim().max(500),
  selection: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("raw"),
      quality: z.enum(["Normal", "Handpicked"]),
      suta: z.literal([4, 5, 6]),
    }),
    z.object({
      type: z.literal("roasted"),
      flavour: z
        .string()
        .refine(
          (name) =>
            name === "Mixed flavours" || flavours.some((f) => f.name === name),
        ),
    }),
  ]),
});

export async function POST(request: Request) {
  if (!sameOrigin(request)) return jsonError("Invalid request origin.", 403);
  if (!process.env.DATABASE_URL)
    return jsonError("Enquiry tracking is unavailable.", 503);
  const body = await readBody(request, 4000)
    .then((buffer) => JSON.parse(buffer.toString()))
    .catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return jsonError("Check the quote details.");
  const { reference, name, phone, quantity, notes, selection } = parsed.data;
  if (quantity < bulkMinimum[selection.type])
    return jsonError("Quantity is below the minimum.");
  const label =
    selection.type === "raw"
      ? selection.quality + " raw makhana · " + selection.suta + " suta"
      : "Roasted makhana · " + selection.flavour;
  const rate =
    selection.type === "raw"
      ? bulkRates[selection.quality][selection.suta]
      : roastedRate;
  try {
    await getPool().execute(
      "INSERT INTO wholesale_enquiries (id, name, phone, selection, quantity, unit, rate, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = id",
      [
        reference,
        name,
        phone,
        label,
        quantity,
        selection.type === "raw" ? "kg" : "jars",
        rate,
        notes,
      ],
    );
    return Response.json({ recorded: true });
  } catch {
    return jsonError("Enquiry tracking is temporarily unavailable.", 503);
  }
}
