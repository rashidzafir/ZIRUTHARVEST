import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getPool, transaction, type RowDataPacket } from "@zirut/db";
import { verifyPassword } from "@zirut/db/password";

const lifetime = 8 * 60 * 60;
const secure =
  process.env.NODE_ENV === "production" &&
  process.env.ADMIN_URL !== "http://localhost:3001";
const cookieName = secure ? "__Host-zirut-admin" : "zirut-admin";
const hash = (token: string) =>
  createHash("sha256").update(token).digest("hex");
interface AdminUser extends RowDataPacket {
  id: number;
  email: string;
  password_hash?: string;
}

export async function trustedAction() {
  const configured =
    process.env.ADMIN_URL ||
    (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "");
  return Boolean(
    configured &&
    (await headers()).get("origin") === new URL(configured).origin,
  );
}

async function attemptAllowed(email: string) {
  return transaction(async (connection) => {
    const buckets = [
      [hash("admin-global"), 100],
      [hash("admin:" + email), 8],
    ] as const;
    for (const [bucket, limit] of buckets) {
      await connection.execute(
        `INSERT INTO rate_limits (bucket, attempts, expires_at) VALUES (?, 1, CURRENT_TIMESTAMP + INTERVAL 10 MINUTE)
         ON DUPLICATE KEY UPDATE attempts = IF(expires_at <= CURRENT_TIMESTAMP, 1, LEAST(attempts + 1, ?)),
           expires_at = IF(expires_at <= CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL 10 MINUTE, expires_at)`,
        [bucket, limit + 1],
      );
      const [rows] = await connection.execute<
        (RowDataPacket & { attempts: number })[]
      >("SELECT attempts FROM rate_limits WHERE bucket = ?", [bucket]);
      if (rows[0].attempts > limit) return false;
    }
    return true;
  });
}

export async function signIn(email: string, password: string) {
  if (!(await attemptAllowed(email))) return false;
  const pool = getPool();
  const [rows] = await pool.execute<AdminUser[]>(
    "SELECT id, email, password_hash FROM admin_users WHERE email = ? AND active = TRUE",
    [email],
  );
  const user = rows[0];
  if (!(await verifyPassword(password, user?.password_hash)) || !user)
    return false;
  const cookieStore = await cookies();
  const previous = cookieStore.get(cookieName)?.value;
  const token = randomBytes(32).toString("hex");
  await transaction(async (connection) => {
    await connection.execute(
      "INSERT INTO admin_sessions (token_hash, user_id, expires_at) VALUES (?, ?, CURRENT_TIMESTAMP + INTERVAL 8 HOUR)",
      [hash(token), user.id],
    );
    if (previous)
      await connection.execute(
        "DELETE FROM admin_sessions WHERE token_hash = ?",
        [hash(previous)],
      );
    await connection.execute("DELETE FROM rate_limits WHERE bucket = ?", [
      hash("admin:" + email),
    ]);
  });
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    secure,
    sameSite: "strict",
    path: "/",
    maxAge: lifetime,
  });
  return true;
}

export async function requireAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) redirect("/login");
  const [rows] = await getPool().execute<AdminUser[]>(
    `SELECT u.id, u.email FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > CURRENT_TIMESTAMP AND u.active = TRUE`,
    [hash(token)],
  );
  if (!rows[0]) redirect("/login");
  return rows[0];
}

export async function signOut() {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (token)
    await getPool().execute("DELETE FROM admin_sessions WHERE token_hash = ?", [
      hash(token),
    ]);
  store.set(cookieName, "", {
    httpOnly: true,
    secure,
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}
