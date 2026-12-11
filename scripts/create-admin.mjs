import { getPool } from "@zirut/db/pool";
import { createPasswordHash } from "@zirut/db/password";

const email = process.argv[2]?.trim().toLowerCase();
const password = process.env.ZIRUT_ADMIN_PASSWORD;
if (
  !email ||
  email.length > 190 ||
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
  !password ||
  password.length < 14 ||
  password.length > 128
) {
  throw new Error(
    "Pass an email and set ZIRUT_ADMIN_PASSWORD to a password of 14 to 128 characters.",
  );
}
const pool = getPool();
try {
  await pool.execute(
    "INSERT INTO admin_users (email, password_hash) VALUES (?, ?)",
    [email, await createPasswordHash(password)],
  );
  console.log("Administrator created.");
} finally {
  await pool.end();
}
