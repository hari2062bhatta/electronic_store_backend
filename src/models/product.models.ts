import type { IProduct } from "../types/product.types.js";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema<IProduct>({
  product_name: {
    type: String,
    required: true,
    trim: true,
  },
  product_image: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  brand: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  discount: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },
});

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;