import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_mcuULfYSrx34@ep-crimson-bread-aekw1l90-pooler.c-2.us-east-2.aws.neon.tech/meetai?sslmode=require&channel_binding=require",
  },
});