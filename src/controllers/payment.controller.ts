import { RequestHandler } from "express";
import Payment from "../models/payment.models.js";

interface CreatePayment {
  carts: {
    product: string;
    qty: number;
    price: number;
  }[];
  totalAmount: number;
}

export const createPayment: RequestHandler<
  {},
  {},
  CreatePayment
> = async (req, res) => {
  try {
    const { carts, totalAmount } = req.body;

    if (!carts || carts.length === 0) {
      res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
      return;
    }

    const response = await Payment.create({
      user: req.user?._id,
      carts,
      totalAmount,
    });

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: response,
    });

  } catch (err) {
    console.error("Payment creation error:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      err
    });
  }
};


interface UpdatePayment{

    paymentStatus?:string,
    orderStatus?:string,
}
export const updatePayment:RequestHandler<{_id:string},{},UpdatePayment>=async(req,res)=>{

    const {paymentStatus,orderStatus}=req.body
        const {_id}=req.params
    try{
        const isExist=await Payment.findOne({_id})
        if(!isExist){
            return res.status(400).json({success:false,message:"id not found "})
        }
        const response=await Payment.findByIdAndUpdate(_id,{
            paymentStatus,
            orderStatus
        },{new:true})
            if(response){
        res.status(200).json({success:true,message:"payment updated"})
            }
            else{
                res.status(400).json({success:false,message:"what did you wrong"})
            }
    }
    catch(err){
        res.status(500).json({success:false,message:"internal server error "})

    }
}