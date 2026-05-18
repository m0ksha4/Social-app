import { Types } from "mongoose";
import { SYS_STORY_TYPE } from "../enums";

export interface IStory{
 userId:Types.ObjectId,
 viewers?: Types.ObjectId[],
 type:SYS_STORY_TYPE,
 media: string
}