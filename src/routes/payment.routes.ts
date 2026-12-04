import express from "express"
import authMiddlewares from "../middleware/authMiddlewares.js";
import { createPayment, updatePayment } from "../controllers/payment.controller.js";


const paymentRouter=express.Router()
 paymentRouter.post("/createorder",authMiddlewares,createPayment)
 paymentRouter.put("/updatepayment/:_id",authMiddlewares,updatePayment)


export default paymentRouter;