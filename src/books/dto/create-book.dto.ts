import { IsString, IsInt, IsOptional, Min, IsNotEmpty } from "class-validator";
export class CreateBookDto {
  @IsNotEmpty() @IsString() title: string;
  @IsNotEmpty() @IsString() author: string;
  @IsNotEmpty() @IsString() isbn: string;
  @IsNotEmpty() @IsString() description: string;
  @IsOptional() @IsString() coverImage?: string;
  @IsInt() @Min(1) totalCopies: number;
  @IsInt() genreId: number;
}
