import { drizzle } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import * as schema from "./schema";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(process.cwd(), ".data/pglite");
export const client = new PGlite(dbPath);
export const db = drizzle(client, { schema });

export async function initDb() {
  await migrate(db, { migrationsFolder: path.resolve(__dirname, "../migrations") });
}

export * from "./schema";
