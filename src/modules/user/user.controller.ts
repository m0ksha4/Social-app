import { NextFunction, Request, Response, Router } from "express";
import { multerUploadFile } from "../../common";
import userService from "./user.service";
import { Types } from "mongoose";
import { isAuthenticate } from "../../middleware";
const router = Router()
//upload profilePic
router.post("/profile-pic",isAuthenticate,multerUploadFile().single("profile-pic"),
async(req:Request,res:Response,next:NextFunction)=>{
const data =await userService.uploadPrifilePic(
    req.file as Express.Multer.File,
    new Types.ObjectId(req.user.sub))
return res.status(200).json({success:true,data})
})
router.get("/",isAuthenticate, async (req:Request,res:Response,next:NextFunction)=>
    {
        const {user,friend}= await userService.getProfile(new Types.ObjectId(req.user.sub))
        return res.status(200).json({message:"Succes",data:{user,friend}})
    })

export default router