import { Module } from '@nestjs/common';
import { VideosModule } from './modules/videos/video.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    DatabaseModule, 
    VideosModule
  ],
})
export class AppModule {}
