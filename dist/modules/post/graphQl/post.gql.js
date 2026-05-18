"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postQuery = void 0;
const post_type_1 = require("./post.type");
exports.postQuery = {
    post: {
        type: post_type_1.PostType,
        resolve: getPost
    }
};
