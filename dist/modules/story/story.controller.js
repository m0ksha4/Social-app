"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const story_service_1 = __importDefault(require("./story.service"));
const mongoose_1 = require("mongoose");
const middleware_1 = require("../../middleware");
const router = (0, express_1.Router)();
router.post("/add", middleware_1.isAuthenticate, async (req, res, next) => {
    const story = await story_service_1.default.add(new mongoose_1.Types.ObjectId(req.user.sub), req.body);
    res.status(201).json({ success: true, data: story });
});
exports.default = router;
