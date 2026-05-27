import { IsNotEmpty, IsString } from "class-validator";

export class CreateKanjiDto {

    @IsString()
    @IsNotEmpty()
    symbol!: string;

    @IsString()
    @IsNotEmpty()
    meaning!: string;
}