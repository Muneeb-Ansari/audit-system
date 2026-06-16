import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});


if (pool) {
  console.log("Database connected successfully.");
} else {
  console.error("Failed to connect to the database.");
}

export const db = drizzle(pool);