import { Types } from "mongoose";
import { storyRepo, StoryRepository } from "../../DB/models/story/story.repository";

 class StoryService{
constructor(private readonly storyRepository:StoryRepository){}
 async add (userId:Types.ObjectId,data:any){
    //create story 
    return await this.storyRepository.create({userId,...data}) 
}
}
export default new StoryService(storyRepo)