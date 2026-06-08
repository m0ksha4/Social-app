import { NextFunction, Request, Response, Router } from "express";
import blockService from "./block.service";
import { Types } from "mongoose";
import { isAuthenticate } from "../../middleware";

const router = Router()

router.post("/:blockedId",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
   await blockService.blockUser(
    new Types.ObjectId(req.user.sub),
    new Types.ObjectId(req.params.blockedId as string))
  return res.sendStatus(204)
})

export default router