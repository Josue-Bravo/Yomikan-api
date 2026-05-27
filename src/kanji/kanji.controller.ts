import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { KanjiService } from './kanji.service';
import { CreateKanjiDto } from './dto/Create-Kanji.dto';
import { UpdateKanjiDto } from './dto/Update-Kanji.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('kanji')
export class KanjiController {
    constructor(private readonly kanjiService: KanjiService) { }


    @Get()
    findAll() {
        return this.kanjiService.findAll()
    }

    @Get(":id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.kanjiService.findOne(id)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Post()
    create(@Body() dto: CreateKanjiDto) {
        return this.kanjiService.create(dto)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Patch(':id')
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() dto: UpdateKanjiDto
    ) {
        return this.kanjiService.update(id, dto)
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @HttpCode(204)
    @Delete(':id')
    delete(@Param("id", ParseIntPipe) id: number) {
        return this.kanjiService.delete(id)
    }
}
