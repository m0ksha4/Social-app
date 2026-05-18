"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentQuery = void 0;
const mongoose_1 = require("mongoose");
const comment_service_1 = __importDefault(require("../comment.service"));
const comment_type_gql_1 = require("./comment.type.gql");
exports.commentQuery = {
    comment: {
        type: comment_type_gql_1.CommentQGLType,
        resolve: async () => {
            return await comment_service_1.default.getComment(new mongoose_1.Types.ObjectId("69ea76386bb8565eace1b57e"));
        }
    }
};
