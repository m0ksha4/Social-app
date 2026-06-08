import { Types } from "mongoose";
import { chatRepo, ChatRepository } from "../../DB/models/chat/chat.repository";
import { messageRepo, MessageRepository } from "../../DB/models/message/message.repository";
import { BadRequestExcepation } from "../../common";

class ChatService{
    constructor(
        private readonly chatRepository:ChatRepository,
        private readonly messageRepository:MessageRepository

    ){}

    async getChat(userId:Types.ObjectId,loginUser:Types.ObjectId){
     const chat = await this.chatRepository.getOne({participants:{$all:[userId,loginUser]}})
        if(!chat)throw new BadRequestExcepation("chat not found")
     const message = await this.getMessages(userId,loginUser,chat._id)
        return { chat, message}
    }
    async getMessages(userId:Types.ObjectId,loginUser:Types.ObjectId,chatId:Types.ObjectId){
        return await this.messageRepository.getAll({
            $or: 
            [{sender:userId},{sender:loginUser}],chat:chatId
        },{},{limit:10,sort:{createAt:-1}})
    }
}
export default new ChatService(chatRepo,messageRepo)