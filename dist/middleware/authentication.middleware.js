"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthenticate = exports.isAuthGQl = void 0;
const jsonwebtoken_1 = require("jsonwebtoken");
const common_1 = require("../common");
const config_1 = require("../config");
const isAuthGQl = (context) => {
    const authorization = context.headers.authorization;
    const token = authorization?.split(' ')[1];
    if (!token)
        throw new common_1.BadRequestExcepation("token is Required");
    context.payloada = (0, jsonwebtoken_1.verify)(token, config_1.ACCESS_TOKEN_SECRET);
    return;
};
exports.isAuthGQl = isAuthGQl;
const isAuthenticate = (req, res, next) => {
    const authorization = req.headers.authorization;
    console.log("AUTH HEADER:", req.headers.authorization);
    if (!authorization)
        throw new common_1.BadRequestExcepation("token is Required");
    const token = authorization?.split(' ')[1];
    if (!token)
        throw new common_1.BadRequestExcepation("token is Required");
    req.user = (0, jsonwebtoken_1.verify)(token, config_1.ACCESS_TOKEN_SECRET);
    next();
};
exports.isAuthenticate = isAuthenticate;
