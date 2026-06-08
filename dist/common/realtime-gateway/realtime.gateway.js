"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RealTimeGateWay = void 0;
const socket_io_1 = require("socket.io");
const jsonwebtoken_1 = require("jsonwebtoken");
const config_1 = require("../../config");
const init_1 = require("../cache/redis/init");
class RealTimeGateWay {
    _io;
    cacheProvider;
    constructor(server) {
        this._io = new socket_io_1.Server(server, { cors: { origin: "*" } }),
            this.cacheProvider = init_1.redisCacheProvider;
    }
    establishConnection() {
        this._io.use((socket, next) => {
            try {
                socket.data = (0, jsonwebtoken_1.verify)(socket.handshake.auth.token, config_1.ACCESS_TOKEN_SECRET);
                next();
            }
            catch (error) {
                next(error);
            }
        });
        this._io.on("connection", async (socket) => {
            console.log("new connection", socket.id);
            //add socket id to lodinUser
            let socketIdsLoginUser = `socketIds:${socket.data.sub}`;
            await this.cacheProvider.addToSet(socketIdsLoginUser, socket.id);
            const setIds = await this.cacheProvider.getAllSet(socketIdsLoginUser);
            socket.on("disconnect", async () => {
                // remove socket.id from loginUser
                await this.cacheProvider.rmSet(socketIdsLoginUser, socket.id);
                console.log("disconnect", socket.id);
            });
        });
    }
    get io() {
        return this._io;
    }
}
exports.RealTimeGateWay = RealTimeGateWay;
