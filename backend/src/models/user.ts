import { pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 128 }).notNull(),
  name: varchar("name", { length: 64 }),
  password: varchar("password", { length: 128 }),
  createdAt: timestamp("created_at").defaultNow(),
});