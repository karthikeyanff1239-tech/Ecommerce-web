import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productId: Number,
  name: String,
  price: Number,
  quantity: Number,
});

export default mongoose.model("Cart", cartSchema);