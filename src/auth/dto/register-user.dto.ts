import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';
export enum Role { USER = 'USER', LIBRARIAN = 'LIBRARIAN' }
export class RegisterUserDto {
  @IsNotEmpty() @IsString() name: string;
  @IsNotEmpty() @IsEmail() email: string;
  @IsNotEmpty() @IsString() @MinLength(6) password: string;
  @IsOptional() @IsEnum(Role) role?: Role;
}
