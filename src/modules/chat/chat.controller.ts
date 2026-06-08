import { NextFunction, Request, Response, Router } from "express";
import { isAuthenticate } from "../../middleware";
import chatService from "./chat.service";
import { Types } from "mongoose";

const router= Router()

router.get("/:userId",isAuthenticate,async(req:Request,res:Response,next:NextFunction)=>{
    const {chat,message}= await chatService.getChat(new Types.ObjectId(req.params.userId as string),new Types.ObjectId(req.user.sub))
    return res.status(200).json({
        message:"Success",data:{chat,message}
    })
})
export default router