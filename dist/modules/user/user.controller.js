"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const common_1 = require("../../common");
const user_service_1 = __importDefault(require("./user.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
//upload profilePic
router.post("/profile-pic", (0, common_1.multerUploadFile)().single("profile-pic"), async (req, res, next) => {
    const data = await user_service_1.default.uploadPrifilePic(req.file, new mongoose_1.Types.ObjectId("69e3e918d5ed872351ddc326"));
    return res.status(200).json({ success: true, data });
});
exports.default = router;
