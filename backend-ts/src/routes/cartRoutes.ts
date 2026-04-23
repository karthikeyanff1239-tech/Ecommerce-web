import express from "express";
import Cart from "../models/Cart";

const router = express.Router();

router.get("/", async (req, res) => {
  const cart = await Cart.find();
  res.json(cart);
});

router.post("/", async (req, res) => {
  const { productId, name, price, quantity } = req.body;

  const existing = await Cart.findOne({ productId });

  if (existing) {
    existing.quantity += quantity;
    await existing.save();
  } else {
    await Cart.create({ productId, name, price, quantity });
  }

  res.json({ message: "Added to cart" });
});

router.delete("/", async (req, res) => {
  await Cart.deleteMany();
  res.json({ message: "Cart cleared" });
});

export default router;