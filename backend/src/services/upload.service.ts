import { Injectable } from "@nestjs/common";
import { CompleteMultipartUploadCommand, CreateMultipartUploadCommand, GetObjectCommand, S3Client, UploadPartCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import "dotenv/config";

@Injectable()
export class UploadService {
    private s3Client: S3Client;
    constructor() {
      this.s3Client = new S3Client({
        region: process.env.AWS_S3_REGION!,
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
        },
      });
    }

    async createMultiparUpload(key: string, fileSize: number ) {
      const CHUNK_SIZE = 5 * 1024 * 1024
      const numParts = Math.ceil(fileSize / CHUNK_SIZE)

      const command = new CreateMultipartUploadCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: key,
        Expires: new Date(Date.now() + 60 * 1000) // 1 minute
      })
    
      const { UploadId } = await this.s3Client.send(command)
      
      if (!UploadId) {
        throw new Error('Failed to create multipart upload')
      }

      const preSignedUrls: string[] = []

      for (let i = 1; i <= numParts; i++) {
        preSignedUrls.push(
          await this.generatePresignedPartUrl(key, i, UploadId)
        )
      }

      return {
        uploadId: UploadId,
        preSignedUrls
      } 
    }

    async completeMultiparUpload(key: string, uploadId: string, completedParts: { ETag: string; PartNumber: number }[]) {
      const command = new CompleteMultipartUploadCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: key,
        UploadId: uploadId,
        MultipartUpload: {
          Parts: completedParts,
        },
      })

      return await this.s3Client.send(command)
    }

    async generatePresignedPartUrl(key: string, partNumber: number, uploadId: string) {
      const command = new UploadPartCommand({
        Bucket: process.env.AWS_S3_BUCKET!,
        Key: key,
        PartNumber: partNumber,
        UploadId: uploadId
      })

      const url = await getSignedUrl(this.s3Client, command, {
        expiresIn: 900,
      })
      return url
    }
}