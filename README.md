# Next.js on Figala

Next.js 16 with Drizzle ORM and PostgreSQL. A guestbook that counts visits; the database migrations run before every
deployment, and the health check at `/api/health` also checks the database.

[![Deploy to Figala](https://figala.dev/button.svg)](https://figala.dev/deploy?template=nextjs)

## Deploy

- The button above: a new repository in your GitHub account, a project with a PostgreSQL database, the first deployment.
- Or with the CLI: `npx figala templates deploy nextjs --repo my-app`.
- Or ask your AI agent: "Deploy the Figala Next.js template".

Every push to the repository deploys. `figala.toml` describes the service and the database.

## Local development

```bash
npm install
cp .env.example .env.local   # set DATABASE_URL
npm run db:migrate
npm run dev
```

## Database

The schema is in `src/db/schema.ts`. After changing it, run `npm run db:generate` and commit the new migration in
`drizzle/`. Figala applies it before the next deployment (`predeploy` in `figala.toml`).
