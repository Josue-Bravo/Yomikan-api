import { Module } from '@nestjs/common';
import { ReadingService } from './reading.service';
import { ReadingController } from './reading.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reading } from './entities/Reading.entity';
import { Kanji } from '../kanji/entities/kanji.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reading, Kanji])],
  controllers: [ReadingController],
  providers: [ReadingService]
})
export class ReadingModule {}
