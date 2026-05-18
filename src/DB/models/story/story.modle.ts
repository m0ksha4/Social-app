import { model, Schema, Types } from "mongoose";
import { IStory } from "../../../common/interfaces/story.interface";
import { SYS_STORY_TYPE } from "../../../common";
const schema = new Schema<IStory>({
userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
viewers:[{type:Schema.Types.ObjectId,ref:"User"}],
type:{type:String,enum:SYS_STORY_TYPE,required:true},
media:{type:String}
},{timestamps:true})
export const Story = model("Story",schema)
// TTL: 24 hours
schema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });