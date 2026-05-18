"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserGQLType = void 0;
const graphql_1 = require("graphql");
exports.UserGQLType = new graphql_1.GraphQLObjectType({
    name: "UserQuery",
    fields: {
        _id: { type: graphql_1.GraphQLID },
        userName: { type: graphql_1.GraphQLString },
        email: { type: graphql_1.GraphQLString },
        password: { type: graphql_1.GraphQLString },
        phoneNumber: { type: graphql_1.GraphQLString },
        role: { type: graphql_1.GraphQLInt },
        provider: { type: graphql_1.GraphQLInt },
        gender: { type: graphql_1.GraphQLInt },
        profilePic: { type: graphql_1.GraphQLString }
    }
});
