import { JwtPayload, verify } from "jsonwebtoken";
import { BadRequestExcepation } from "../common";
import { ACCESS_TOKEN_SECRET } from "../config";
import { NextFunction, Request, Response } from "express";

export const isAuthGQl=(context:any)=>{
    const authorization= context.headers.authorization;
    const token = authorization?.split(' ')[1];
    if(!token) throw new BadRequestExcepation("token is Required")
   context.payloada = verify(token,ACCESS_TOKEN_SECRET) as JwtPayload
    return
    }

    export const isAuthenticate=(req:Request,res:Response,next:NextFunction)=>{
    const authorization= req.headers.authorization;
    console.log("AUTH HEADER:", req.headers.authorization);
     if(!authorization) throw new BadRequestExcepation("token is Required")
    const token = authorization?.split(' ')[1];
    if(!token) throw new BadRequestExcepation("token is Required")
    req.user = verify(token,ACCESS_TOKEN_SECRET) as JwtPayload
    next()
    }