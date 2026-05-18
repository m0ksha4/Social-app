"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentQGLType = void 0;
const graphql_1 = require("graphql");
const user__gql_type_1 = require("../../user/graphql/user..gql.type");
const post_gql_type_1 = require("../../post/graphQl/post.gql.type");
exports.CommentQGLType = new graphql_1.GraphQLObjectType({
    name: "CommentQuery",
    fields: {
        userId: { type: user__gql_type_1.UserGQLType, resolve: (parent) => {
                return parent.userId;
            } },
        postId: { type: post_gql_type_1.PostGQLType, resolve: (parent) => {
                return parent.postId;
            } },
        attachment: { type: graphql_1.GraphQLString },
        content: { type: graphql_1.GraphQLString },
        reactionsCount: { type: graphql_1.GraphQLInt },
        mentions: { type: new graphql_1.GraphQLList(user__gql_type_1.UserGQLType) }
    }
});
