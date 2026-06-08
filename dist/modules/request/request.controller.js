"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const request_service_1 = __importDefault(require("./request.service"));
const mongoose_1 = require("mongoose");
const middleware_1 = require("../../middleware");
const router = (0, express_1.Router)();
//send request
router.post("/:receiverId", middleware_1.isAuthenticate, async (req, res, next) => {
    await request_service_1.default.sendRequest(new mongoose_1.Types.ObjectId(req.user.sub), new mongoose_1.Types.ObjectId(req.params.receiverId));
    return res.sendStatus(204);
});
//accept request
router.post("/accept/:id", middleware_1.isAuthenticate, async (req, res, next) => {
    await request_service_1.default.acceptRequest(new mongoose_1.Types.ObjectId(req.user.sub), new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
//decline Request
router.delete("/decline/:id", middleware_1.isAuthenticate, async (req, res, next) => {
    await request_service_1.default.declineRequest(new mongoose_1.Types.ObjectId(req.user.sub), new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
//remove friend
router.delete("/remove/:friendId", middleware_1.isAuthenticate, async (req, res, next) => {
    await request_service_1.default.removeFriend(new mongoose_1.Types.ObjectId(req.user.sub), new mongoose_1.Types.ObjectId(req.params.friendId));
    return res.sendStatus(204);
});
exports.default = router;
