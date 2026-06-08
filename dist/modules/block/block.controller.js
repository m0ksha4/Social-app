"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const block_service_1 = __importDefault(require("./block.service"));
const mongoose_1 = require("mongoose");
const middleware_1 = require("../../middleware");
const router = (0, express_1.Router)();
router.post("/:blockedId", middleware_1.isAuthenticate, async (req, res, next) => {
    await block_service_1.default.blockUser(new mongoose_1.Types.ObjectId(req.user.sub), new mongoose_1.Types.ObjectId(req.params.blockedId));
    return res.sendStatus(204);
});
exports.default = router;
