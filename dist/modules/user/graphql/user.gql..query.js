"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMutation = exports.userQuery = void 0;
const graphql_1 = require("graphql");
const user__gql_type_1 = require("./user..gql.type");
exports.userQuery = {
    user: {
        type: user__gql_type_1.UserGQLType,
        resolve: () => {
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
            phoneNumber: { type: graphql_1.GraphQLString }
        },
        resolve: () => { }
    }
};
