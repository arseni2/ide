import {Body, Controller, Get, Param, Post, Query, UseGuards} from '@nestjs/common';
import {UsersService} from '../services/users.service';
import {CreateUserDto} from '../dto/create-user.dto';
import {CurrentUserId} from "../decorators/GetUserId.decorator";
import {AuthGuard} from "../guard/Auth.guard";
import {ApiBearerAuth} from "@nestjs/swagger";

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {
    }

    @Post('/auth')
    auth(@Body() createUserDto: CreateUserDto) {
        return this.usersService.auth(createUserDto);
    }

    @ApiBearerAuth()
    @Get('/me')
    @UseGuards(AuthGuard)
    me(@CurrentUserId() userId: number) {
        return this.usersService.me(userId);
    }

    @Get()
    findByUsername(@Query("username") username: string) {
        return this.usersService.findByUsername(username);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.usersService.findOne(+id);
    }
}
