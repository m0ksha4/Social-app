import express, { NextFunction, Request, Response } from "express"
import { authRouter, blockRouter, commentRouter, postRouter, requestRouter, storyRouter, userRouter } from "./modules"
import { BadRequestExcepation, NotFoundExcepation } from "./common"
import { connectDB } from "./DB/connection"
import { redisConnect } from "./DB/redis.connect"
import { s3CloudProvider } from "./common/cloud/s3/init"
import { pipeline } from "node:stream"
import { promisify } from "node:util"
import { createHandler } from "graphql-http/lib/use/express"
import {GraphQLError, GraphQLObjectType, GraphQLSchema} from "graphql"
import { userGQLQuery } from "./modules/user/graphql/user.gql.query"
import { postGQLQuery } from "./modules/post/graphQl/post.gql.query"
import { commentQuery } from "./modules/comment/graphql/comment.query.gql"
import { postMutationGQl } from "./modules/post/graphQl/post.mutation.gql"
import { RealTimeGateWay } from "./common/realtime-gateway/realtime.gateway"
import cors from 'cors'
const pipelinePromise=promisify(pipeline)
export function bootstrap() {
  const app = express()
  const port = 3000
  // to get files
  app.use("/uploads/*paths",async(req: Request, res: Response, next: NextFunction)=>{
    let key=(req.params.paths as string[]).join('/')
    const fileExist=await s3CloudProvider.getFile(key)
    if(!fileExist){throw new NotFoundExcepation("file not found")}
    await pipelinePromise(fileExist,res)
  })
  app.use(cors({origin:"*"}))
  //connect to DB
  connectDB()
  redisConnect()
  let query=new GraphQLObjectType({
    name:"RootQuery",
    fields:{
      ...userGQLQuery,
      ...postGQLQuery,
      ...commentQuery
    }
  })
  let mutation=new GraphQLObjectType({
    name:"RootMutation",
    fields:{
           ...postMutationGQl
          }
  })
  let schema = new GraphQLSchema({
    query,
    mutation
  })
  app.all("/graphql",createHandler({
  context:(req)=>{
    const headers = req.headers
    return {headers}
  },
    schema,
    formatError:(error)=>{
      return{
        message:error.message,
        success:false,
        statusCode:error.cause || 500 
      } as unknown as GraphQLError
    }
         }))
  app.use(express.json())
//routing app
app.use("/auth",authRouter)
app.use("/post",postRouter)
app.use("/comment",commentRouter)
app.use("/request",requestRouter)
app.use("/block",blockRouter)
app.use("/user",userRouter)
app.use("/story",storyRouter)


//global error handler
app.use((error:Error,req:Request,res:Response,next:NextFunction)=>{
res.status(error.cause as number || 500).json({
message:error.message,
success:false,
details:error instanceof BadRequestExcepation ? error.details:undefined,
stack:error.stack
})






//App listening
})
 const server = app.listen(port, () => {
    console.log(`App Running On Port ${port}`)
  })
  const realTimeGateWay = new RealTimeGateWay(server)
  const io = realTimeGateWay.io
}