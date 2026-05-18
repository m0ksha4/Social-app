import {  GraphQLObjectType, GraphQLString, GraphQLID, GraphQLInt } from 'graphql';
export const UserGQLType=new GraphQLObjectType({
    name:"UserQuery",
    fields:{
        _id:{type:GraphQLID},
       userName:{type:GraphQLString},
        email:{type:GraphQLString},
        password:{type:GraphQLString},
        phoneNumber:{type:GraphQLString},
        role:{type:GraphQLInt},
        provider:{type:GraphQLInt},
        gender:{type:GraphQLInt},
        profilePic:{type:GraphQLString}
    }
})