import type { RequestHandler } from "express";
import Cart from "../models/cart.models.js";
import { Request, Response } from "express";
import Product from "../models/product.models.js";
export const addCart: RequestHandler<{ productId: string }> = async (
  req,
  res,
) => {
  try {
    const productId = req.params.productId;
    if(!productId){
      return res.status(400).json({success:false,message:"invalid product"})
    }
    const isAlready = await Cart.findOne({ "items.product": productId });
    if (isAlready) {
      return res.status(409).json({ success: false, message: "already added" });
    }
    const response = await Cart.create({
      user: req.user._id,
      items: [
        {
          product: productId,
          qty: 1,
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const viewCart = async (req: Request, res: Response) => {
  try {
    const response = await Cart.find({ user: req.user._id }).populate(
      "items.product",
    );
    console.log(response);
    res.status(200).json({ success: true, data: response });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "internal server errror",err });
  }
};

interface UpdateParams {
  type: string;
  _id: string;
}
export const updateCart:RequestHandler<{type:string,_id:string}> = async (req:Request, res: Response) => {
  const { type, _id } = req.params;

  try {
    const cart = await Cart.findOne({
      _id,
      user: req.user._id,
    }).populate("items.product","stock");
    // console.log(cart)

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }
    const product =await Product.findOne({
      _id:cart.items[0].product
    })
      if(!product?.stock){
        return 

      }
    if(type==="increment"){
        if(cart.items[0].qty>product?.stock){
          return   res.status(400).json({success:false,message:"stockfull"})
        }

      const response =await Cart.findByIdAndUpdate(_id,{
        $inc:{
          "items.0.qty":1,}
      })
   
      res.status(200).json({success:true,message:"inrement"})
    }
    else if (type==="decrement"){
      if(cart.items[0].qty<2){
        return 1

      }
      const response =await Cart.findByIdAndUpdate(_id,{
        $inc:{
          "items.0.qty":-1,
        }
      })
     
      res.status(200).json({success:true,message:"decrement"}) 
    }
    else{
      res.status(400).json({success:false,message:"invalid type "})
    }
  
  } catch (err) {
    console.log(err)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
interface RemoveParams {
  _id: string;
}
export const removeCart:RequestHandler<{_id:string}> = async (req: Request, res: Response) => {
  const id = req.params._id;
  console.log(id);
  try {
    const response = await Cart.findOneAndDelete({_id:id,user:req.user?._id});
    if (response) {
      res
        .status(200)
        .json({ success: true, message: "cart remove successfully" });
    } else {
      res.status(400).json({ success: false, message: "id not found " });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err });
  }
};


export const removeAllCarts=async (req:Request,res:Response)=>{
  try{
    const response=await Cart.deleteMany({user:req.user._id})
    res.status(200).json({success:true,message:"clear cart"})
  }
  catch(err){
    
  }
}
