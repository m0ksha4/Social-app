import { Types } from "mongoose";
import postService from "../post.service";
import { PostGQLType } from "./post.gql.type";

export const postGQLQuery={
    post:{
        type:PostGQLType,
        resolve:async()=>{
           return await postService.getPost(new Types.ObjectId("69e781e4eedb2e12c1075637"))
        }
    }
}