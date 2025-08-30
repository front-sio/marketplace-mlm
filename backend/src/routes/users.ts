import { Router } from "express";
import { db } from "../db.js";
import { users } from "../models/user.js";

export const userRouter = Router();

// Get all users
userRouter.get("/", async (_req, res) => {
  const allUsers = await db.select().from(users);
  res.json(allUsers);
});

// Add new user
userRouter.post("/", async (req, res) => {
  const { email, name, password } = req.body;
  const result = await db.insert(users).values({
    email,
    name,
    password, // NOTE: plaintext for now, add hashing later!
  }).returning();
  res.status(201).json(result[0]);
});