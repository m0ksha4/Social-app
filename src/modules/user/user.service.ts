import { Types } from "mongoose";
import { ICloudProvider } from "../../common/cloud/cloud.interface";
import { s3CloudProvider } from "../../common/cloud/s3/init";
import { UserReactionRepository } from "../../DB/models/user-reaction/user-reaction.repository";
import { userRepo, UserRepository } from "../../DB/models/user/user.repository";
import { NotFoundExcepation } from "../../common";
import { userFriendRepo, UserFriendRepository } from "../../DB/models/user-friend/user-friend.repository";

class UserService{
    constructor(private readonly cloudProvider:ICloudProvider,
        private readonly userRepository : UserRepository,
        private readonly userFriendRepository : UserFriendRepository
    ){}
     async getProfile(userId:Types.ObjectId){
       const user = await this.userRepository.getOne({_id:userId})
       const friend = await this.userFriendRepository.getAll({
        $or:[
        {user:userId},
        {friend:userId}
            ]
        },{},{populate:[{path:"user"},{path:"friend"}]})
        return {user,friend};

    }  
   async uploadPrifilePic(file:Express.Multer.File,userId:Types.ObjectId){
    if (!file) {
   throw new Error("file is required")
    }
    // 1 upload to S3 
        const key = await this.cloudProvider.uploadFile(file,`/users/${userId.toString()}`)
    // 2 update to DB 
    const user = await this.userRepository.updateOne(
        {_id:userId},
        {profilePic:key},
        {returnDocument:"before"})
    if(!user){throw new NotFoundExcepation("User not found")}
    // 3 del old file 
  if(user.profilePic) await this.cloudProvider.deleteFile(user.profilePic)
    }
}

export default new UserService(s3CloudProvider,userRepo,userFriendRepo)