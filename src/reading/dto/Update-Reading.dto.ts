import { CreateReadingDto } from "./Create-Reading.dto";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateReadingDto extends PartialType(CreateReadingDto) { }