import User from "../models/user.models.js";
// import GlobalError from '../utils/GlobalError.js'
import bcrypt from "bcrypt";
import { Request, RequestHandler, Response } from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();
export const createUser = async (req: Request, res: Response) => {
  const { email, password, address, contact, fullName } = req.body;

  if (
    !email?.trim() ||
    !password?.trim() ||
    !address?.trim() ||
    !fullName?.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid user input",
    });
  }

  try {
    const user = await User.findOne({ email });

    if (user) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      email,
      password: hashPassword,
      address,
      contact,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "user not found " });
    }

    const checkPassword = bcrypt.compareSync(password, user.password);
    if (checkPassword) {
      const secret: string | undefined = process.env.JWT_SECRET;
      if (!secret) {
        return res
          .status(500)
          .json({ success: false, message: "jwt secret missing" });
      }

      const access_token = await jwt.sign(
        { _id: user._id.toString(), role: user.role },
        secret,
        { expiresIn: "30s" },
      );
      const refresh_token = await jwt.sign(
        {
          _id: user._id,
          role: user.role,
        },
        secret,
        { expiresIn: "7d" },
      );
      res.cookie("access_token", access_token, {
        httpOnly: true,
        maxAge: 30 * 1000,
      });
      res.cookie("refresh_token", refresh_token, {
        httpOnly: true,
        maxAge: 7*24*60 * 60 * 1000,
      });

      res
        .status(200)
        .json({ success: true, message: "user login successfully" });
    } else {
      return res.status(404).json({ success: false, message: "invalid user" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "server error " });
    // res.status(500).json(new GlobalError(500,"server error "));
  }
};

export const viewUser = async (req: Request, res: Response) => {
  try {
    const user = await User.find();
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: "server error " });
  }
};

export const profile=async(req:Request,res:Response)=>{

try{
  const response=await User.findOne({_id:req.user?._id}).select('-password')
  if(response){
    res.status(200).json({success:true,message:"user already authenticated",data:response})
  }
  else{
    res.status(400).json({success:false,message:"login first"})
  }

}
catch(err){
  res.status(500).json({success:false,messasge:"internal server error "})

}

}


export const logout=(req:Request,res:Response)=>{

  try{
    res.clearCookie("access_token")
    res.clearCookie("refresh_token")
    res.status(200).json({success:true,message:"logout successfully "})

  }
  catch(err){
    res.status(200).json({success:false,message:"some error "})

  }
}



export const refreshToken = async (req: Request, res: Response) => {
    try {
        const token = req.cookies.refresh_token;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Login first"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "JWT secret unavailable"
            });
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

        if (typeof verifyToken === "string") {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        const access_token = jwt.sign(
            { _id: verifyToken._id,role:verifyToken.role },
            process.env.JWT_SECRET,
            { expiresIn: "30s" }
        );

        res.cookie("access_token", access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge:  30 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Access token generated successfully"
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token"
        });
    }
};


export const deleteUser:RequestHandler<{id:string}>=async(req:Request,res:Response)=>{
const {id}=req.params
  try{
      const response =await User.findByIdAndDelete(id)
      res.status(200).json({success:true,message:"user deleted successfully"})
  }
  catch(err){
res.status(500).json({success:false,message:"some internal error "})
  }

}


interface UpdateUserBody {
  fullName?: string;
  age?: number;
  email?: string;
  role?: string;
}

export const updateUser: RequestHandler<
  { id: string },
  {},
  UpdateUserBody
> = async (req, res) => {
  const { id } = req.params;

  try {
    const response = await User.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!response) {
      res.status(404).json({
        success: false,
        message: "User not found"
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: response
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Some internal error"
    });
  }
};