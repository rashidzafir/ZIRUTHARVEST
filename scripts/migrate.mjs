import { readdir, readFile } from "node:fs/promises";
import { getPool } from "@zirut/db/pool";

const pool = getPool();
const directory = new URL("../database/", import.meta.url);
const lock = "SHA2(CONCAT(DATABASE(), ':zirut-migrations'), 256)";
const connection = await pool.getConnection();
try {
  const [[result]] = await connection.query(`SELECT GET_LOCK(${lock}, 30) AS acquired`);
  if (Number(result.acquired) !== 1) throw new Error("Could not acquire the migration lock.");
  await connection.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (filename VARCHAR(190) PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)",
  );
  for (const filename of (await readdir(directory))
    .filter((file) => /^\d+_.+\.sql$/.test(file))
    .sort()) {
    const [applied] = await connection.execute(
      "SELECT filename FROM schema_migrations WHERE filename = ?",
      [filename],
    );
    if (applied.length) continue;
    const statements = (
      await readFile(new URL(filename, directory), "utf8")
    ).split(/;\s*(?:\r?\n|$)/);
    for (const statement of statements) {
      if (statement.trim()) await connection.query(statement);
    }
    await connection.execute("INSERT INTO schema_migrations (filename) VALUES (?)", [
      filename,
    ]);
    console.log("Applied " + filename);
  }
} finally {
  connection.destroy();
  await pool.end();
}
