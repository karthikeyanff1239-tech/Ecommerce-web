import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  code: String,
  price: Number,
  image: String,
});

export default mongoose.model("Product", productSchema);