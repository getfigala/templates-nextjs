// Applies the migrations in ./drizzle to DATABASE_URL. Figala runs it before every deployment (predeploy in figala.toml);
// it uses only runtime dependencies, so it works in the production image too.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
await client.end();
console.log("migrations applied");
