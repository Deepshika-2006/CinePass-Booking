import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config();

const sqlHost = process.env.MYSQL_HOST || process.env.SQL_HOST;
const sqlDbName = process.env.MYSQL_DATABASE || process.env.SQL_DB_NAME;
const user = process.env.MYSQL_USER || process.env.SQL_USER || process.env.SQL_ADMIN_USER;
const password = process.env.MYSQL_PASSWORD || process.env.SQL_PASSWORD || process.env.SQL_ADMIN_PASSWORD;

if (!sqlHost) {
  throw new Error("MYSQL_HOST or SQL_HOST must be set in environment variables.");
}
if (!sqlDbName) {
  throw new Error("MYSQL_DATABASE or SQL_DB_NAME must be set in environment variables.");
}
if (!user) {
  throw new Error("MYSQL_USER or SQL_USER/SQL_ADMIN_USER must be set in environment variables.");
}
if (!password) {
  throw new Error("MYSQL_PASSWORD or SQL_PASSWORD/SQL_ADMIN_PASSWORD must be set in environment variables.");
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    host: sqlHost,
    user: user,
    password: password,
    database: sqlDbName,
    port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT) : (process.env.SQL_PORT ? parseInt(process.env.SQL_PORT) : 3306),
  },
  verbose: true
});
