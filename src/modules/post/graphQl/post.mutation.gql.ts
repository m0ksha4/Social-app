import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { PostGQLType } from "./post.gql.type";
import postService from "../post.service";
import { Types } from "mongoose";

export const postMutationGQl={
    addPost:{
        type:PostGQLType,
        args:{
            content:{type:GraphQLString},
            attachments:{type:new GraphQLList(GraphQLString)},
            userId:{type:GraphQLString}
        },
        resolve:async(_:any,args:{content:string,attachments:string[],userId:string})=>{
          return await postService.create(args,new Types.ObjectId(args.userId))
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
        resolve:async(_:any,args:{content:string,attachments:string[],userId:string,postId:string})=>{
          const{deletedCount}= await postService.deletePost(new Types.ObjectId(args.postId),new Types.ObjectId(args.userId))
          return !!deletedCount;}// convert number to booleean (true) =>> 1 -> !1 -> false -> !false -> true 
        }
}