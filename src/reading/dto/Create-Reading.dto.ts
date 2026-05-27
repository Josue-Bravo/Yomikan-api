import { Type } from "class-transformer";
import { IsNotEmpty, IsString } from "class-validator";
import { ForeignKey } from "typeorm";

export class CreateReadingDto {

    @IsString()
    @IsNotEmpty()
    kana!: string;

    @IsString()
    @IsNotEmpty()
    type!: string;

    @Type(() => Number)
    kanji_id!: number
}