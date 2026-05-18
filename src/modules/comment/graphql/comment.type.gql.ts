import { GraphQLObjectType, GraphQLString, GraphQLID, GraphQLInt, GraphQLList } from 'graphql';
import { UserGQLType } from '../../user/graphql/user..gql.type';
import { PostGQLType } from '../../post/graphQl/post.gql.type';
export const CommentQGLType=new GraphQLObjectType({
    name :"CommentQuery",
    fields:{
       userId:{type:UserGQLType,resolve:(parent:any)=>{
        return parent.userId
       }},
       postId:{type:PostGQLType,resolve:(parent:any)=>{
        return parent.postId
       }},
       attachment:{type:GraphQLString},
       content:{type:GraphQLString},
       reactionsCount:{type:GraphQLInt},
       mentions:{type:new GraphQLList(UserGQLType)}
       
    }
})