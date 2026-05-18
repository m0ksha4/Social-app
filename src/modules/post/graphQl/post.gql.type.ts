import { GraphQLObjectType, GraphQLString, GraphQLID, GraphQLInt, GraphQLList } from 'graphql';
import { UserGQLType } from '../../user/graphql/user..gql.type';
export const PostGQLType=new GraphQLObjectType({
    name:"PostQuery",
    fields:{
        content:{type:GraphQLString},
        attachments:{type:new GraphQLList(GraphQLString)},
        reactionsCount:{type:GraphQLInt},
        commentsCount:{type:GraphQLInt},
        sharesCount:{type:GraphQLInt},
        user:{
            type:UserGQLType,
                resolve:(parent:any)=>{
                     return parent.userId
        }}
    }
})