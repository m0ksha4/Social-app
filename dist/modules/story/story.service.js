"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const story_repository_1 = require("../../DB/models/story/story.repository");
class StoryService {
    storyRepository;
    constructor(storyRepository) {
        this.storyRepository = storyRepository;
    }
    async add(userId, data) {
        //create story 
        return await this.storyRepository.create({ userId, ...data });
    }
}
exports.default = new StoryService(story_repository_1.storyRepo);
