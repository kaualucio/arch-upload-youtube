import { IsArray, IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class CompletedPart {
  @IsString()
  @IsNotEmpty()
  ETag: string;

  @IsNumber()
  PartNumber: number;
}

export class CompleteMultipartUploadDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompletedPart)
  completedUrls: CompletedPart[];

  @IsString()
  @IsNotEmpty()
  uploadId: string;

  @IsString()
  @IsNotEmpty()
  videoId: string;
}