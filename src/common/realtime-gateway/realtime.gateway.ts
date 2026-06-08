import {Server, Socket} from 'socket.io'
import { Server as HttpServer } from 'node:http'
import { verify } from 'jsonwebtoken'
import { ACCESS_TOKEN_SECRET } from '../../config'
import { ICacheProvider } from '../cache/cache.interface'
import { redisCacheProvider } from '../cache/redis/init'
export class RealTimeGateWay{
    
    private _io : Server
    private readonly cacheProvider:ICacheProvider
   
    constructor(server : HttpServer){
        this._io= new Server(server,{cors:{origin:"*"}}),
        this.cacheProvider=redisCacheProvider
    }
  public establishConnection(){

    this._io.use((socket:Socket,next:any)=>{
    try {
        socket.data= verify(socket.handshake.auth.token,ACCESS_TOKEN_SECRET)
    next()
    } catch (error) {
        next(error)
    }
    })

    this._io.on("connection",async(socket:Socket)=>{
        console.log("new connection",socket.id);
        //add socket id to lodinUser
        let socketIdsLoginUser = `socketIds:${socket.data.sub}`
        await this.cacheProvider.addToSet(socketIdsLoginUser,socket.id)
        const setIds= await this.cacheProvider.getAllSet(socketIdsLoginUser)

        socket.on("disconnect",async()=>{
            // remove socket.id from loginUser
            await this.cacheProvider.rmSet(socketIdsLoginUser,socket.id)
            console.log("disconnect",socket.id); })
         })
  }
   public get io():Server{
             return this._io } 
}