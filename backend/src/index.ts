import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { productRouter } from "./routes/products";
import { userRouter } from "./routes/users";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);

app.get("/", (_req, res) => {
  res.send("Marketplace backend is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});