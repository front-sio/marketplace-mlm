import { pgTable, serial, varchar, integer, timestamp } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 128 }),
  description: varchar("description", { length: 512 }),
  price: integer("price"),
  createdAt: timestamp("created_at").defaultNow(),
});