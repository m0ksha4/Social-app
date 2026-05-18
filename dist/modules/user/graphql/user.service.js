"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUser = void 0;
const user_model_1 = require("../../../DB/models/user/user.model");
const getUser = () => {
    return {
        _id: 1,
        name: "medo",
        email: "medo342@gmail.com",
        password: "sdgseg852$@#WD",
        phoneNumber: "010215635788"
    };
};
exports.getUser = getUser;
const createUser = async (parent, arg) => {
    return await user_model_1.User.create(arg);
};
exports.createUser = createUser;
