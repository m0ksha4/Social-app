import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { PostGQLType } from "./post.gql.type";
import postService from "../post.service";
import { Types } from "mongoose";
import { isAuthGQl, isValidGQL } from "../../../middleware";
import { createPostSchema } from "../post.dto";
import { postRepo } from "../../../DB/models/post/post.repository";

export const postMutationGQl={
    addPost:{
        type:PostGQLType,
        args:{
            content:{type:GraphQLString},
            attachments:{type:new GraphQLList(GraphQLString)},
            
        },
        resolve:async(_:any,args:{content:string,attachments:string[]},context:any)=>{
          isAuthGQl(context)
         await isValidGQL(createPostSchema,args)
          return await postService.create(args,new Types.ObjectId(context.payload.sub))
        }
    },
    updatePost:{
         type:PostGQLType,
        args:{
            content:{type:GraphQLString},
            attachments:{type:new GraphQLList(GraphQLString)},
            userId:{type:GraphQLString},
            postId:{type:new GraphQLNonNull(GraphQLString)}
        },
        resolve:async(_:any,args:{content:string,attachments:string[],userId:string,postId:string})=>{
          return await postService.updatePost(
            new Types.ObjectId(args.postId),
            new Types.ObjectId(args.userId),
            args)
        }},
        deletePost:{
            type:GraphQLBoolean,
             args:{
            userId:{type:GraphQLString},
            postId:{type:new GraphQLNonNull(GraphQLString)}
        },
        resolve:async(_:any,args:{content:string,attachments:string[],userId:string,postId:string},context:any)=>{
          isAuthGQl(context)
          const userId = context.payload.sub
          const{deletedCount}= await postRepo.delete({_id:args.postId,userId})
          return !!deletedCount;}// convert number to booleean (true) =>> 1 -> !1 -> false -> !false -> true 
        }
}