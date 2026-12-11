import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { ThrottlerGuard } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register') register(@Body() dto: RegisterUserDto) { return this.authService.register(dto); }
  @Post('login') @UseGuards(ThrottlerGuard) login(@Body() dto: LoginUserDto) { return this.authService.login(dto); }
}
