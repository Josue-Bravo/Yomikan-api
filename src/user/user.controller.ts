import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/Create-User.dto';
import { UpdateUserDto } from './dto/Update-User.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('user')
export class UserController {
    constructor(
        private readonly userService: UserService
    ) { }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Get()
    findAll() {
        return this.userService.findAll()
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN, Role.USER)
    @Get(":id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.userService.findOne(id)
    }

    @Post()
    create(@Body() body: CreateUserDto) {
        return this.userService.create(body)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.USER)
    @Patch(":id")
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() body: UpdateUserDto
    ) {
        return this.userService.update(id, body)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Delete(":id")
    delete(@Param("id", ParseIntPipe) id: number) {
        return this.userService.delete(id)
    }
}
