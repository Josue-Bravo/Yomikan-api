import { PartialType } from '@nestjs/mapped-types';
import { CreateKanjiDto } from './Create-Kanji.dto';

export class UpdateKanjiDto extends PartialType(CreateKanjiDto) { }