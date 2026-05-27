import { BadRequestException, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateKanjiDto } from './dto/Create-Kanji.dto';
import { UpdateKanjiDto } from './dto/Update-Kanji.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Kanji } from './entities/kanji.entity';
import { Repository } from 'typeorm';


@Injectable()
export class KanjiService {
    constructor(
        @InjectRepository(Kanji)
        private readonly kanjiRepository: Repository<Kanji>
    ) { }

    findAll() {
        return this.kanjiRepository.find({ relations: { readings: true } })
    }

    async findOne(id: number) {
        const kanji = await this.kanjiRepository.findOne({
            where: { id },
            relations: {
                readings: true
            }
        });

        if (!kanji) {
            throw new NotFoundException('Kanji não encontrado');
        }

        return kanji
    }

    async create(dto: CreateKanjiDto) {

        try {
            const kanji = this.kanjiRepository.create(dto)

            await this.kanjiRepository.save(kanji);

            return {
                "message": `Kanji Criado com sucesso!`,
                "data": kanji
            }
        } catch (error) {
            throw new BadRequestException('Esse kanji já existe')
        }
    }

    async update(id: number, dto: UpdateKanjiDto) {

        const kanji = await this.findOne(id)

        Object.assign(kanji, dto)

        await this.kanjiRepository.save(kanji)

        return {
            message: 'Kanji atualizado com sucesso',
            data: kanji
        };
    }

    async delete(id: number) {
        const kanji = await this.findOne(id)
        this.kanjiRepository.remove(kanji)
    }
}
