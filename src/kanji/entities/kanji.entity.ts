import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Reading } from "../../reading/entities/Reading.entity";

@Entity()
export class Kanji {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    symbol!: string;

    @Column()
    meaning!: string;

    @OneToMany(() => Reading, (reading) => reading.kanji)
    readings!: Reading[]
}