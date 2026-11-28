import type { IUser } from "../types/user.types.js";
import mongoose from "mongoose";
const userSchema = new mongoose.Schema<IUser>({
  fullName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    required: true,
  },

  contact: {
    type: String,
    required: true,
  },
  role:{
    type:String,
    enum:["super admin","customer","product manager","guest","accountant","support","inventory manager"],
    default:"customer"
  }
});


const User=mongoose.model<IUser>('User',userSchema)

export default User;