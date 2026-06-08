"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const common_1 = require("./common");
const connection_1 = require("./DB/connection");
const redis_connect_1 = require("./DB/redis.connect");
const init_1 = require("./common/cloud/s3/init");
const node_stream_1 = require("node:stream");
const node_util_1 = require("node:util");
const express_2 = require("graphql-http/lib/use/express");
const graphql_1 = require("graphql");
const user_gql_query_1 = require("./modules/user/graphql/user.gql.query");
const post_gql_query_1 = require("./modules/post/graphQl/post.gql.query");
const comment_query_gql_1 = require("./modules/comment/graphql/comment.query.gql");
const post_mutation_gql_1 = require("./modules/post/graphQl/post.mutation.gql");
const realtime_gateway_1 = require("./common/realtime-gateway/realtime.gateway");
const cors_1 = __importDefault(require("cors"));
const pipelinePromise = (0, node_util_1.promisify)(node_stream_1.pipeline);
function bootstrap() {
    const app = (0, express_1.default)();
    const port = 3000;
    // to get files
    app.use("/uploads/*paths", async (req, res, next) => {
        let key = req.params.paths.join('/');
        const fileExist = await init_1.s3CloudProvider.getFile(key);
        if (!fileExist) {
            throw new common_1.NotFoundExcepation("file not found");
        }
        await pipelinePromise(fileExist, res);
    });
    app.use((0, cors_1.default)({ origin: "*" }));
    //connect to DB
    (0, connection_1.connectDB)();
    (0, redis_connect_1.redisConnect)();
    let query = new graphql_1.GraphQLObjectType({
        name: "RootQuery",
        fields: {
            ...user_gql_query_1.userGQLQuery,
            ...post_gql_query_1.postGQLQuery,
            ...comment_query_gql_1.commentQuery
        }
    });
    let mutation = new graphql_1.GraphQLObjectType({
        name: "RootMutation",
        fields: {
            ...post_mutation_gql_1.postMutationGQl
        }
    });
    let schema = new graphql_1.GraphQLSchema({
        query,
        mutation
    });
    app.all("/graphql", (0, express_2.createHandler)({
        context: (req) => {
            const headers = req.headers;
            return { headers };
        },
        schema,
        formatError: (error) => {
            return {
                message: error.message,
                success: false,
                statusCode: error.cause || 500
            };
        }
    }));
    app.use(express_1.default.json());
    //routing app
    app.use("/auth", modules_1.authRouter);
    app.use("/post", modules_1.postRouter);
    app.use("/comment", modules_1.commentRouter);
    app.use("/request", modules_1.requestRouter);
    app.use("/block", modules_1.blockRouter);
    app.use("/user", modules_1.userRouter);
    app.use("/story", modules_1.storyRouter);
    //global error handler
    app.use((error, req, res, next) => {
        res.status(error.cause || 500).json({
            message: error.message,
            success: false,
            details: error instanceof common_1.BadRequestExcepation ? error.details : undefined,
            stack: error.stack
        });
        //App listening
    });
    const server = app.listen(port, () => {
        console.log(`App Running On Port ${port}`);
    });
    const realTimeGateWay = new realtime_gateway_1.RealTimeGateWay(server);
    const io = realTimeGateWay.io;
}
