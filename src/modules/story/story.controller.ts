import { NextFunction, Request, Response, Router } from "express";
import storyService from "./story.service";
import { Types } from "mongoose";
import { isAuthenticate } from "../../middleware";
const router = Router()

router.post("/add",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
 const story = await storyService.add(new Types.ObjectId(req.user.sub),req.body)
 res.status(201).json({success:true,data:story})
})

export default router