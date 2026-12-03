import { Request,Response, NextFunction } from "express";
import { RequestHandler } from "react-router";



const roleMiddlewares= (allowedRoles:string[])=>{ return async(req:Request,res:Response,next:NextFunction)=>{

    if(!req.user){
        console.log("this is working")
       return  res.status(401).json({success:false,message:"please login first"})
    }
    if(!allowedRoles.includes(req.user.role)){
        console.log("second working ")
        return res.status(403).json({success:false,message:"permission denied"})
    }
    next()
}}

export default roleMiddlewares;