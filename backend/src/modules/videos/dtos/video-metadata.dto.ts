import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class VideoMetadataDto {
  @IsString()
  @IsNotEmpty()
  readonly filename: string;

  @IsString()
  @IsNotEmpty()
  readonly mimeType: string;

  @IsNumber()
  @Min(1)
  readonly size: number;
}