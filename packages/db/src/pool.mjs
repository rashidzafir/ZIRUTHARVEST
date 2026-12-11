import mysql from "mysql2/promise";

let pool;
export function getPool() {
  if (pool) return pool;
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const url = new URL(process.env.DATABASE_URL);
  if (url.protocol !== "mysql:" || !url.hostname || url.pathname.length < 2) {
    throw new Error("DATABASE_URL must be a MySQL URL with a database.");
  }
  pool = mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    ssl:
      process.env.DATABASE_TLS === "true"
        ? {
            rejectUnauthorized: true,
            ca: process.env.DATABASE_CA_PEM?.replace(/\\n/g, "\n"),
          }
        : undefined,
    timezone: "Z",
    connectionLimit: 5,
    queueLimit: 30,
    enableKeepAlive: true,
    connectTimeout: 5000,
  });
  pool.on("connection", (connection) => {
    connection.query("SET time_zone = '+00:00'");
  });
  return pool;
}
