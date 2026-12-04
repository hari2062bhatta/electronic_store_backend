import mongoose from "mongoose";

export interface IPaymentCart {
  product: mongoose.Types.ObjectId;
  qty: number;
  price: number;
}

export interface IPayment {
  user: mongoose.Types.ObjectId;
  carts: IPaymentCart[];
  totalAmount: number;
  paymentStatus: "success" | "failed" | "pending";
  paymentMethod: "esewa" | "khalti" | "others";
  orderStatus: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
}