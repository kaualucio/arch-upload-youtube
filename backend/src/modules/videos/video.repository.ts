import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Prisma, Video } from '../../generated/prisma/client';

@Injectable()
export class VideoRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.VideoCreateInput): Promise<Video> {
    return this.prisma.video.create({
      data,
    });
  }

  async update(id: string, data: Prisma.VideoUpdateInput): Promise<Video> {
    return this.prisma.video.update({
      where: { id },
      data,
    });
  }

  async findById(id: string): Promise<Video | null> {
    return this.prisma.video.findUnique({
      where: { id },
    });
  }

  async findByFilename(filename: string): Promise<Video | null> {
    return this.prisma.video.findFirst({
      where: { filename },
    });
  }

  async findAll(): Promise<Video[]> {
    const allVideos  = await this.prisma.video.findMany({
      where: {  
        status: 'completed',
      },
    });

    return allVideos.map(video => ({
      ...video,
      size: Number(video.size) as any,
    }))
  }
}
