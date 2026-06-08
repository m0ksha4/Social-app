import { NextFunction, Request, Response, Router } from "express";
import requestService from "./request.service";
import { Types } from "mongoose";
import { isAuthenticate } from "../../middleware";
const router = Router()

//send request
router.post("/:receiverId",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.sendRequest(
    new Types.ObjectId(req.user.sub),
    new Types.ObjectId(req.params.receiverId as string))
  return res.sendStatus(204)
})

//accept request
router.post("/accept/:id",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.acceptRequest(
    new Types.ObjectId(req.user.sub),
    new Types.ObjectId(req.params.id as string))
  return res.sendStatus(204)
})


//decline Request
router.delete("/decline/:id",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.declineRequest(
   new Types.ObjectId(req.user.sub),
    new Types.ObjectId(req.params.id as string))
  return res.sendStatus(204)
})

//remove friend
router.delete("/remove/:friendId",isAuthenticate,async (req:Request,res:Response,next:NextFunction)=>{
   await requestService.removeFriend(
    new Types.ObjectId(req.user.sub),
    new Types.ObjectId(req.params.friendId as string))
  return res.sendStatus(204)
})
export default router