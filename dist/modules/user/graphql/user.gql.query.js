"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMutation = exports.userGQLQuery = void 0;
const graphql_1 = require("graphql");
const user__gql_type_1 = require("./user..gql.type");
const user_service_1 = __importDefault(require("../user.service"));
const mongoose_1 = require("mongoose");
exports.userGQLQuery = {
    user: {
        type: user__gql_type_1.UserGQLType,
        resolve: async () => {
            return await user_service_1.default.getProfile(new mongoose_1.Types.ObjectId("69e3e918d5ed872351ddc326"));
        }
    }
};
exports.userMutation = {
    createUser: {
        type: user__gql_type_1.UserGQLType,
        arg: {
            _id: { type: graphql_1.GraphQLID },
            name: { type: graphql_1.GraphQLString },
            email: { type: graphql_1.GraphQLString },
            password: { type: graphql_1.GraphQLString },
            phoneNumber: { type: graphql_1.GraphQLString },
            role: { type: graphql_1.GraphQLInt },
            provider: { type: graphql_1.GraphQLInt },
            gender: { type: graphql_1.GraphQLInt },
            profilePic: { type: graphql_1.GraphQLString }
        },
        resolve: () => { }
    }
};
