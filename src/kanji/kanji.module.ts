import { Module } from '@nestjs/common';
import { KanjiController } from './kanji.controller';
import { KanjiService } from './kanji.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Kanji } from './entities/kanji.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Kanji])],
  controllers: [KanjiController],
  providers: [KanjiService]
})
export class KanjiModule {}
