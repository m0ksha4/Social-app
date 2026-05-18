import { NextFunction, Request, Response, Router } from "express";
import { multerUploadFile } from "../../common";
import userService from "./user.service";
import { Types } from "mongoose";
const router = Router()
//upload profilePic
router.post("/profile-pic",multerUploadFile().single("profile-pic"),
async(req:Request,res:Response,next:NextFunction)=>{
const data =await userService.uploadPrifilePic(
    req.file as Express.Multer.File,
    new Types.ObjectId("69e3e918d5ed872351ddc326"))
return res.status(200).json({success:true,data})
})

export default router