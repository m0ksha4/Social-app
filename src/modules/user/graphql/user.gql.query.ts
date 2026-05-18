import { GraphQLID, GraphQLInt, GraphQLString } from "graphql";
import { UserGQLType } from "./user..gql.type";
import userService from "../user.service";
import { Types } from "mongoose";

export const userGQLQuery={
    user:{
        type:UserGQLType,
        resolve:async()=>{
          return await userService.getProfile(new Types.ObjectId("69e3e918d5ed872351ddc326"))
        }
    }
}
export const userMutation={
    createUser:{
    type:UserGQLType,
    arg:{
       _id:{type:GraphQLID},
       name:{type:GraphQLString},
       email:{type:GraphQLString},
       password:{type:GraphQLString},
       phoneNumber:{type:GraphQLString},
       role:{type:GraphQLInt},
       provider:{type:GraphQLInt},
       gender:{type:GraphQLInt},
       profilePic:{type:GraphQLString}
    },
    resolve:()=>{}
    }
}