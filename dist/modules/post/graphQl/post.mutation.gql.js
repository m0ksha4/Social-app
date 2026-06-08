"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMutationGQl = void 0;
const graphql_1 = require("graphql");
const post_gql_type_1 = require("./post.gql.type");
const post_service_1 = __importDefault(require("../post.service"));
const mongoose_1 = require("mongoose");
const middleware_1 = require("../../../middleware");
const post_dto_1 = require("../post.dto");
const post_repository_1 = require("../../../DB/models/post/post.repository");
exports.postMutationGQl = {
    addPost: {
        type: post_gql_type_1.PostGQLType,
        args: {
            content: { type: graphql_1.GraphQLString },
            attachments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
        },
        resolve: async (_, args, context) => {
            (0, middleware_1.isAuthGQl)(context);
            await (0, middleware_1.isValidGQL)(post_dto_1.createPostSchema, args);
            return await post_service_1.default.create(args, new mongoose_1.Types.ObjectId(context.payload.sub));
        }
    },
    updatePost: {
        type: post_gql_type_1.PostGQLType,
        args: {
            content: { type: graphql_1.GraphQLString },
            attachments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
            userId: { type: graphql_1.GraphQLString },
            postId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) }
        },
        resolve: async (_, args) => {
            return await post_service_1.default.updatePost(new mongoose_1.Types.ObjectId(args.postId), new mongoose_1.Types.ObjectId(args.userId), args);
        }
    },
    deletePost: {
        type: graphql_1.GraphQLBoolean,
        args: {
            userId: { type: graphql_1.GraphQLString },
            postId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) }
        },
        resolve: async (_, args, context) => {
            (0, middleware_1.isAuthGQl)(context);
            const userId = context.payload.sub;
            const { deletedCount } = await post_repository_1.postRepo.delete({ _id: args.postId, userId });
            return !!deletedCount;
        } // convert number to booleean (true) =>> 1 -> !1 -> false -> !false -> true 
    }
};
