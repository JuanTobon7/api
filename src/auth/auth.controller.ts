import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user/create-user.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}
    @Post('register')
    register(@Body() dto: CreateUserDto){
        return this.authService.createUser(dto);
    }
}
