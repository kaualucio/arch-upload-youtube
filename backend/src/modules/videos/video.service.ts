import { Injectable } from "@nestjs/common";
import { VideoRepository } from "./video.repository";
import { VideoMetadataDto } from "./dtos/video-metadata.dto";
import { Prisma, Video } from "../../generated/prisma/client";

@Injectable()
export class VideoService {
  constructor(private readonly videoRepository: VideoRepository) {}

  async findAll(): Promise<Video[]> {
    return this.videoRepository.findAll();
  }

  async addVideoMetadata(videoMetadataDto: VideoMetadataDto): Promise<Video> {
    return this.videoRepository.create({
      ...videoMetadataDto,
      size: BigInt(videoMetadataDto.size),
      url: '',
    });
  }

  async updateVideo(id: string, data: Prisma.VideoUpdateInput): Promise<Video> {
    return this.videoRepository.update(id, data);
  }

  async completeUpload(videoId: string, url: string): Promise<Video> {
    return await this.videoRepository.update(videoId, {
      url,
      status: 'completed',
    });
  }
}