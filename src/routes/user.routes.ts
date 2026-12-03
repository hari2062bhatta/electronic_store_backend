import express from "express"
import {createUser,loginUser,viewUser,profile, logout, refreshToken, deleteUser, updateUser} from "../controllers/user.controller.js"
import authMiddlewares from "../middleware/authMiddlewares.js"
import roleMiddlewares from "../middleware/roleMiddlewares.js"

const userRouter=express.Router()

userRouter.post("/create",createUser)
userRouter.post("/login", loginUser)
userRouter.get("/view", authMiddlewares,viewUser)
userRouter.get("/profile",authMiddlewares,profile)
userRouter.post("/logout",authMiddlewares,logout)
userRouter.post("/refreshtoken",refreshToken)
userRouter.delete("/deleteuser/:id",authMiddlewares,roleMiddlewares(["admin"]),deleteUser)
userRouter.put("/updateuser/:id",authMiddlewares,roleMiddlewares(["admin"]),updateUser)

export default userRouter;