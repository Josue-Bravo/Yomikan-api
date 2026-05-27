import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Reading } from './entities/Reading.entity';
import { Repository } from 'typeorm';
import { CreateReadingDto } from './dto/Create-Reading.dto';
import { UpdateReadingDto } from './dto/Update-Reading.dto';
import { Kanji } from '../kanji/entities/kanji.entity';

@Injectable()
export class ReadingService {
    constructor(
        @InjectRepository(Reading)
        private readonly readingRepository: Repository<Reading>,

        @InjectRepository(Kanji)
        private readonly kanjiRepository: Repository<Kanji>,
    ) { }

    findAll() {
        return this.readingRepository.find()
    }

    async findOne(id: number) {
        const Reading = await this.readingRepository.findOne({
            where: { id },
            relations: {
                kanji: true
            }
        })

        if (!Reading) {
            throw new NotFoundException("Leitura não encontrada.")
        }

        return Reading
    }

    async create(dto: CreateReadingDto) {

        const kanji = await this.kanjiRepository.findOneBy({
            id: dto.kanji_id
        })

        if (!kanji) {
            throw new NotFoundException('Kanji não encontrado');
        }

        const reading = this.readingRepository.create({
            kana: dto.kana,
            type: dto.type,
            kanji: kanji
        })

        await this.readingRepository.save(reading)

        return {
            "message": `Leitura Cadastrada com sucesso!`,
            "data": reading
        }

    }

    async update(id: number, dto: UpdateReadingDto) {

        const reading = await this.findOne(id)

        Object.assign(reading, dto)

        await this.readingRepository.save(reading)

        return {
            message: 'Leitura atualizada com sucesso',
            data: reading
        };
    }

    async delete(id: number) {
        const reading = await this.findOne(id)
        this.readingRepository.remove(reading)
    }

}
