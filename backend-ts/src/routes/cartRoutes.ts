import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  const { items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "No items in order" });
  }

  console.log("Order received:", items);

  // 👉 You can save to DB later
  res.json({
    message: "Order placed successfully",
    order: items,
  });
});

export default router;