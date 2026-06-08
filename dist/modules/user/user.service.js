"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const init_1 = require("../../common/cloud/s3/init");
const user_repository_1 = require("../../DB/models/user/user.repository");
const common_1 = require("../../common");
const user_friend_repository_1 = require("../../DB/models/user-friend/user-friend.repository");
class UserService {
    cloudProvider;
    userRepository;
    userFriendRepository;
    constructor(cloudProvider, userRepository, userFriendRepository) {
        this.cloudProvider = cloudProvider;
        this.userRepository = userRepository;
        this.userFriendRepository = userFriendRepository;
    }
    async getProfile(userId) {
        const user = await this.userRepository.getOne({ _id: userId });
        const friend = await this.userFriendRepository.getAll({
            $or: [
                { user: userId },
                { friend: userId }
            ]
        }, {}, { populate: [{ path: "user" }, { path: "friend" }] });
        return { user, friend };
    }
    async uploadPrifilePic(file, userId) {
        if (!file) {
            throw new Error("file is required");
        }
        // 1 upload to S3 
        const key = await this.cloudProvider.uploadFile(file, `/users/${userId.toString()}`);
        // 2 update to DB 
        const user = await this.userRepository.updateOne({ _id: userId }, { profilePic: key }, { returnDocument: "before" });
        if (!user) {
            throw new common_1.NotFoundExcepation("User not found");
        }
        // 3 del old file 
        if (user.profilePic)
            await this.cloudProvider.deleteFile(user.profilePic);
    }
}
exports.default = new UserService(init_1.s3CloudProvider, user_repository_1.userRepo, user_friend_repository_1.userFriendRepo);
