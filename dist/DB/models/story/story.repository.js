"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storyRepo = exports.StoryRepository = void 0;
const abstract_repository_1 = require("../../abstract.repository");
const story_modle_1 = require("./story.modle");
class StoryRepository extends abstract_repository_1.AbstractRepository {
    constructor() {
        super(story_modle_1.Story);
    }
}
exports.StoryRepository = StoryRepository;
exports.storyRepo = new StoryRepository();
