import { Types } from "mongoose";
import commentService from "../comment.service";
import { CommentQGLType } from "./comment.type.gql";

export const commentQuery={
    comment:{
        type:CommentQGLType,
        resolve:async()=>{
          return await commentService.getComment(new Types.ObjectId("69ea76386bb8565eace1b57e"))
        }
    }
   
}