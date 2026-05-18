"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Story = void 0;
const mongoose_1 = require("mongoose");
const common_1 = require("../../../common");
const schema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    viewers: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    type: { type: String, enum: common_1.SYS_STORY_TYPE, required: true },
    media: { type: String }
}, { timestamps: true });
exports.Story = (0, mongoose_1.model)("Story", schema);
// TTL: 24 hours
schema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });
