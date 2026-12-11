// Applies sql/*.sql to DATABASE_URL, in file-name order. Every file is idempotent, so re-running is safe.
// Usage: npm run db:migrate   (reads DATABASE_URL from the environment or .env.local)
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set (add it to .env.local or the environment).");
  process.exit(1);
}

const dir = path.join(import.meta.dirname, "..", "sql");
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
const sql = postgres(url, { max: 1, onnotice: () => {} });

try {
  for (const file of files) {
    process.stdout.write(`→ ${file} … `);
    await sql.unsafe(await readFile(path.join(dir, file), "utf8"));
    console.log("ok");
  }
} finally {
  await sql.end();
}
