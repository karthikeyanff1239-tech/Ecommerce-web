import express from "express";
import Order from "../models/Order";
import Cart from "../models/Cart";

const router = express.Router();

router.post("/", async (req, res) => {
  const { items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const total = items.reduce(
    (sum: number, item: any) =>
      sum + (item.price ?? 0) * (item.quantity ?? 0),
    0
  );

  const order = await Order.create({
    items,
    total,
  });

  // OPTIONAL: clear DB cart also~
  await Cart.deleteMany();

  res.json({ message: "Order placed", order });
});

export default router;