import { Router } from "express";
import { db } from "../db";
import { products } from "../models/product";

export const productRouter = Router();

// Get all products
productRouter.get("/", async (_req, res) => {
  const allProducts = await db.select().from(products);
  res.json(allProducts);
});

// Add new product
productRouter.post("/", async (req, res) => {
  const { name, description, price } = req.body;
  const result = await db.insert(products).values({
    name,
    description,
    price,
  }).returning();
  res.status(201).json(result[0]);
});