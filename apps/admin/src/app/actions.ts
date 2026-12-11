"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin, signIn, signOut, trustedAction } from "@/lib/auth";
import { advanceFulfillment, progress } from "@/lib/operations";

const credentials = z.object({
  email: z.email().max(190),
  password: z.string().min(1).max(128),
});
export async function loginAction(_previous: string, form: FormData) {
  if (!(await trustedAction())) return "Invalid sign-in origin.";
  if (!process.env.DATABASE_URL) return "The admin database is not configured.";
  const input = credentials.safeParse({
    email: String(form.get("email") || "")
      .trim()
      .toLowerCase(),
    password: form.get("password"),
  });
  if (!input.success) return "Enter your administrator email and password.";
  try {
    if (!(await signIn(input.data.email, input.data.password)))
      return "Sign-in failed. Check your details or try again in a few minutes.";
  } catch {
    return "Sign-in is temporarily unavailable.";
  }
  redirect("/");
}

export async function logoutAction() {
  if (!(await trustedAction())) return;
  await signOut();
  redirect("/login");
}

const fulfillment = z.object({
  id: z.uuid({ version: "v4" }),
  from: z.enum(progressKeys()),
});
function progressKeys() {
  return ["unfulfilled", "processing", "shipped"] as const;
}

export async function advanceAction(_previous: string, form: FormData) {
  if (!(await trustedAction())) return "Invalid request origin.";
  const admin = await requireAdmin();
  const input = fulfillment.safeParse({
    id: form.get("order"),
    from: form.get("from"),
  });
  if (!input.success || !progress[input.data.from])
    return "Invalid fulfillment update.";
  try {
    if (!(await advanceFulfillment(input.data.id, input.data.from, admin.id)))
      return "This order changed. Refresh to see the latest status.";
  } catch {
    return "Fulfillment could not be updated. Please try again.";
  }
  revalidatePath("/");
  return "";
}
