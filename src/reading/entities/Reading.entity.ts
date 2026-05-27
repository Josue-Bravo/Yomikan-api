import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Kanji } from "../../kanji/entities/kanji.entity";

@Entity()
export class Reading {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    kana!: string;

    @Column()
    type!: string;

    @ManyToOne(() => Kanji, (kanji) => kanji.readings, {
        onDelete: "CASCADE"
    })
    kanji!: Kanji
}