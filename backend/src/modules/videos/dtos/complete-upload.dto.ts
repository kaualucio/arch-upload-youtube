import { IsNotEmpty, IsString, IsUrl } from "class-validator";

export class CompleteUploadDto {
  @IsString()
  @IsNotEmpty()
  videoId: string;

  @IsUrl()
  url: string;
}
