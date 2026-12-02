import express from "express"
import {createUser,loginUser,viewUser,profile, logout, refreshToken} from "../controllers/user.controller.js"
import authMiddlewares from "../middleware/authMiddlewares.js"

const userRouter=express.Router()

userRouter.post("/create",createUser)
userRouter.post("/login", loginUser)
userRouter.get("/view", authMiddlewares,viewUser)
userRouter.get("/profile",authMiddlewares,profile)
userRouter.post("/logout",authMiddlewares,logout)
userRouter.post("/refreshtoken",refreshToken)

export default userRouter;