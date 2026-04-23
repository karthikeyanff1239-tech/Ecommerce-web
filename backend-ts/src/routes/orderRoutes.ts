import express from "express";
import Order from "../models/Order";
import Cart from "../models/Cart";

const router = express.Router();

router.post("/", async (req, res) => {
  const cartItems = await Cart.find();

  const total = cartItems.reduce(
  (sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0),
  0
);

  const order = await Order.create({
    items: cartItems,
    total,
  });

  await Cart.deleteMany();

  res.json({ message: "Order placed", order });
});

export default router;