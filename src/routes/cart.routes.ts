import express from "express"
import { addCart, removeAllCarts, removeCart, updateCart, viewCart } from "../controllers/cart.controller.js";
import authMiddlewares from "../middleware/authMiddlewares.js";
import roleMiddlewares from "../middleware/roleMiddlewares.js";

const cartRouter=express.Router()


// cartRouter.post("/addcart/:productId",authMiddlewares, addCart)
cartRouter.post("/addcart/:productId", authMiddlewares, addCart);
cartRouter.get("/viewcart",authMiddlewares,viewCart)
cartRouter.delete("/removecart/:_id",authMiddlewares,removeCart)
cartRouter.put("/updatecart/:_id/:type",authMiddlewares,updateCart)
cartRouter.delete("/deleteallcarts",authMiddlewares,removeAllCarts)
export default cartRouter;
// import express from "express";

// const cartRouter = express.Router();

// console.log("CART ROUTER LOADED");

// cartRouter.get("/view", (req, res) => {
//   console.log("CART VIEW ACCESSED");

//   res.status(200).json({
//     success: true,
//     message: "Cart route working",
//   });
// });

// export default cartRouter;