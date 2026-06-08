"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chat_repository_1 = require("../../DB/models/chat/chat.repository");
const message_repository_1 = require("../../DB/models/message/message.repository");
const common_1 = require("../../common");
class ChatService {
    chatRepository;
    messageRepository;
    constructor(chatRepository, messageRepository) {
        this.chatRepository = chatRepository;
        this.messageRepository = messageRepository;
    }
    async getChat(userId, loginUser) {
        const chat = await this.chatRepository.getOne({ participants: { $all: [userId, loginUser] } });
        if (!chat)
            throw new common_1.BadRequestExcepation("chat not found");
        const message = await this.getMessages(userId, loginUser, chat._id);
        return { chat, message };
    }
    async getMessages(userId, loginUser, chatId) {
        return await this.messageRepository.getAll({
            $or: [{ sender: userId }, { sender: loginUser }], chat: chatId
        }, {}, { limit: 10, sort: { createAt: -1 } });
    }
}
exports.default = new ChatService(chat_repository_1.chatRepo, message_repository_1.messageRepo);
