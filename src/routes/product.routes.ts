
import express from "express"
import upload from "../services/multer.js"
import { createProduct, viewProduct } from "../controllers/product.controller.js"
import authMiddlewares from "../middleware/authMiddlewares.js"

const productRouter=express.Router()
productRouter.post("/create",  authMiddlewares,   upload.single('img'),createProduct)
productRouter.get("/view",viewProduct)


export default productRouter
