
import express from "express"
import upload from "../services/multer.js"
import { createProduct, viewProduct } from "../controllers/product.controller.js"


const productRouter=express.Router()
productRouter.post("/create",upload.single('img'),createProduct)
productRouter.get("/view",viewProduct)


export default productRouter
