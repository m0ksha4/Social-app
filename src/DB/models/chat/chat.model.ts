import { model, Schema } from "mongoose";
import { IChat } from "../../../common/interfaces/chat.interface";
import { SYS_CHAT_TYPE } from "../../../common";
const schema = new Schema<IChat>({
participants:{type:[Schema.Types.ObjectId],ref:"User",required:true},
chatType:{type:String,enum:SYS_CHAT_TYPE,default:SYS_CHAT_TYPE.private},
admin:{type:[Schema.Types.ObjectId],ref:"User",required(this) {
  return this.chatType == SYS_CHAT_TYPE.group
},}
},
    {timestamps:true})
export const Chat = model("Chat",schema)