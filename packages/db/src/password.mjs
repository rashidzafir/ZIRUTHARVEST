import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const parameters = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

export async function createPasswordHash(password) {
  const salt = randomBytes(16).toString("hex");
  const digest = await scrypt(password, salt, 64, parameters);
  return salt + ":" + digest.toString("hex");
}

export async function verifyPassword(password, hash) {
  const [salt, stored] = (hash ?? "").split(":");
  const valid =
    /^[0-9a-f]{32}$/.test(salt ?? "") && /^[0-9a-f]{128}$/.test(stored ?? "");
  const expected = valid ? Buffer.from(stored, "hex") : Buffer.alloc(64);
  const actual = await scrypt(
    password,
    valid ? salt : "0".repeat(32),
    64,
    parameters,
  );
  return timingSafeEqual(actual, expected) && valid;
}
