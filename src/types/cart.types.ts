import mongoose from "mongoose";

export interface ICartItem {
  product: mongoose.Types.ObjectId;
  qty: number;
}

export interface ICart {
  user: mongoose.Types.ObjectId;
  items: ICartItem[];
}