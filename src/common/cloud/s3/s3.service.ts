import { DeleteObjectCommand, GetObjectAclCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ICloudProvider } from "../cloud.interface";
import {  S3_BUCKET_NAME } from "../../../config";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Upload } from "@aws-sdk/lib-storage";


interface S3Config{
    region:string,
    credentials:{
        accessKeyId:string,
        secretAccessKey:string
    }
}

export class S3CloudProvider implements ICloudProvider{
    private client:S3Client
    constructor(config:S3Config){
        this.client=new S3Client({
            region:config.region,
            credentials:config.credentials
        })
    }

   async uploadFile(file: Express.Multer.File, path: string): Promise<string> {
        let command=new PutObjectCommand({
            Bucket:S3_BUCKET_NAME,
            Key:`social-app/${path}/${Date.now()}_${file.originalname}`,
            ACL:"public-read",
            ContentType:file.mimetype,
            // Body:file.buffer
        })
       await this.client.send(command)
        return command.input.Key as string
    }
    async uploadFileV2(file: Express.Multer.File, path: string): Promise<string> {
         let command=new PutObjectCommand({
            Bucket:S3_BUCKET_NAME,
            Key:`social-app/${path}/${Date.now()}_${file.originalname}`,
            ContentType:file.mimetype,
            ACL:"public-read"})
            return await getSignedUrl(this.client,command,{expiresIn: 5*60 })
    }
    // to large files
    async uploadLargeFile (file: Express.Multer.File, path: string): Promise<string> {

        const upload = new Upload({
            client : this.client,
            params:{
                 Bucket:S3_BUCKET_NAME,
            Key:`social-app/${path}/${Date.now()}_${file.originalname}`,
            ContentType:file.mimetype,
            ACL:"public-read",
            Body:file.buffer
            }
         })
         const{Key}=await upload.done()
         return Key as string
    }


   async deleteFile(key: string): Promise<boolean|undefined> {
        let command = new DeleteObjectCommand({
            Key:key,
            Bucket:S3_BUCKET_NAME
        })
        const{DeleteMarker}=await this.client.send(command)
        return DeleteMarker
    }
   async getFile(key: string): Promise<NodeJS.ReadableStream | undefined > {
    let command = new GetObjectCommand({
        Key:key,
        Bucket:S3_BUCKET_NAME
    })
    const {Body}=await this.client.send(command)
    return Body as NodeJS.ReadableStream 
    }
} 