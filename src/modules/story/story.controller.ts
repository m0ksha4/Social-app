import { NextFunction, Request, Response, Router } from "express";
import storyService from "./story.service";
import { Types } from "mongoose";
const router = Router()

router.post("/add",async (req:Request,res:Response,next:NextFunction)=>{
 const story = await storyService.add(new Types.ObjectId("69e3e918d5ed872351ddc326"),req.body)
 res.status(201).json({success:true,data:story})
})

export default router