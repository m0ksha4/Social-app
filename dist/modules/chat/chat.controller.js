"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const middleware_1 = require("../../middleware");
const chat_service_1 = __importDefault(require("./chat.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.get("/:userId", middleware_1.isAuthenticate, async (req, res, next) => {
    const { chat, message } = await chat_service_1.default.getChat(new mongoose_1.Types.ObjectId(req.params.userId), new mongoose_1.Types.ObjectId(req.user.sub));
    return res.status(200).json({
        message: "Success", data: { chat, message }
    });
});
exports.default = router;
