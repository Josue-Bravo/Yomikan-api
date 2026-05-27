import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ReadingService } from './reading.service';
import { CreateReadingDto } from './dto/Create-Reading.dto';
import { UpdateReadingDto } from './dto/Update-Reading.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('reading')
export class ReadingController {
    constructor(private readonly readingService: ReadingService) { }

    @Get()
    findAll() {
        return this.readingService.findAll()
    }

    @Get(":id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.readingService.findOne(id)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Post()
    create(@Body() body: CreateReadingDto) {
        return this.readingService.create(body)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Patch(":id")
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() body: UpdateReadingDto
    ) {
        return this.readingService.update(id, body)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Delete(":id")
    delete(@Param("id", ParseIntPipe) id: number){
        return this.readingService.delete(id)
    }

}
