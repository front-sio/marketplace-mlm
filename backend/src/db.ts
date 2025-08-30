import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as productSchema from "./models/product";
import * as userSchema from "./models/user";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, {
  schema: {
    ...productSchema,
    ...userSchema,
  },
});