# Agent notes

- Next.js 16 (App Router) with Drizzle ORM on PostgreSQL. Deployed on Figala; `figala.toml` is the configuration.
- `DATABASE_URL` comes from Figala (`${{db.DATABASE_URL}}`); never hard-code it or commit `.env*` files.
- Schema changes: edit `src/db/schema.ts`, run `npm run db:generate`, commit the migration in `drizzle/`. Do not edit
  applied migrations. Migrations run before the switch (`predeploy`); if one fails, the previous version keeps running.
- Next 16 renders statically by default: call `await connection()` before reading the database in a page or route.
- Health: `GET /api/health` answers 200 when the app and the database are up.
- Deploy: push to the default branch. Logs: `figala logs`; status: `figala status`.
