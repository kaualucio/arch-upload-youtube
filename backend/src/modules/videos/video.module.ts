import { Module } from "@nestjs/common";
import { VideosController } from "./videos.controller";
import { VideoService } from "./video.service";
import { UploadService } from "../../services/upload.service";
import { VideoRepository } from "./video.repository";


@Module({
  imports: [],
  controllers: [VideosController],
  providers: [VideoService, UploadService, VideoRepository],
})
export class VideosModule {}
