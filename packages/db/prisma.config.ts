import "dotenv/config";

import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "./schema",
  typedSql: {
    path: "./schema/sql",
  },
  migrations: {
    path: "./migrations",
    seed: "tsx ./seeds/seed.ts",
  },
  datasource: {
    // Optional so `prisma generate` (postinstall) runs without a database;
    // migrate/seed fail with Prisma's own error when it is missing.
    url: process.env.DATABASE_URL ?? "",
  },
});
