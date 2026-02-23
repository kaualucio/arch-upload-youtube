import { Body, Controller, Get, Post } from "@nestjs/common";
import { VideoService } from "./video.service";
import { UploadService } from "../../services/upload.service";
import { VideoMetadataDto } from "./dtos/video-metadata.dto";
import { CompleteMultipartUploadDto } from "./dtos/complete-multipart-upload.dto";
import { CompleteUploadDto } from "./dtos/complete-upload.dto";
import { ApiResponse } from "../../common/interfaces/api-response.interface";

@Controller('videos')
export class VideosController {
  constructor(
    private readonly videosService: VideoService,
    private readonly uploadService: UploadService,
  ) {}

  @Get()
  async findAll(): Promise<ApiResponse> {
    const videos = await this.videosService.findAll();
    return {
      ok: true,
      data: videos,
    };
  }

  @Post('upload')
  async uploadVideo(@Body() body: VideoMetadataDto): Promise<ApiResponse> {
    const videoCreated = await this.videosService.addVideoMetadata(body);
    const { preSignedUrls, uploadId } = await this.uploadService.createMultiparUpload(
      videoCreated.id,
      Number(videoCreated.size),
    );

    return {
      ok: true,
      data: {
        videoId: videoCreated.id,
        urls: preSignedUrls,
        uploadId,
      },
    };
  }

  @Post('complete-multipart-upload')
  async completeMultipartUpload(
    @Body() body: CompleteMultipartUploadDto,
  ): Promise<ApiResponse> {
    const { completedUrls, uploadId, videoId } = body;

    await this.uploadService.completeMultiparUpload(
      videoId,
      uploadId,
      completedUrls,
    );

    return {
      ok: true,
      data: {
        urls: completedUrls,
        uploadId,
      },
    };
  }

  @Post('complete-upload')
  async completeUpload(@Body() body: CompleteUploadDto): Promise<ApiResponse> {
    const { videoId, url } = body;
    const completedUpload = await this.videosService.completeUpload(videoId, url);
    return {
      ok: true,
      data: {
        url: completedUpload.url,
      },
    };
  }
}
