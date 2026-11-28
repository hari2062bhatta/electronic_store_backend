import Product from "../models/product.models.js";
import type { Request, Response } from "express";

interface CreateProductRequest {
  product_name: string;
  stock?: number;
  brand: string;
  category: string;
  description: string;
  price: number;
  discount?: number;
}

export const createProduct = async (
  req: Request<{}, {}, CreateProductRequest>,
  res: Response
) => {
  const {
    product_name,
    stock,
    brand,
    category,
    description,
    price,
    discount,
  } = req.body;
console.log(product_name,
    stock,
    brand,
    category,
    description,
    price,
    discount,)
  const img = req.file;

  if (!product_name || !brand || !price) {
    return res.status(400).json({
      success: false,
      message: "Data incomplete",
    });
  }

  try {
    const response = await Product.create({
      product_name,
      product_image: img?.filename,
      stock,
      brand,
      description,
      discount,
      price,
      category,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: response,
    });
  } catch (err) {
    console.log(err)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const viewProduct=async(req:Request,res:Response)=>{

  try{
    const response =await Product.find();
    res.status(200).json({success:false,data:response})
  }
  catch(err){
       res.status(500).json({success:false,message:"internal server error"})
  }
}