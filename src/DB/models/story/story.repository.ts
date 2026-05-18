import { IStory } from "../../../common/interfaces/story.interface";
import { AbstractRepository } from "../../abstract.repository";
import { Story } from "./story.modle";

export class StoryRepository extends AbstractRepository<IStory>{
    constructor(){
        super(Story)
    }
}

export const storyRepo = new StoryRepository()