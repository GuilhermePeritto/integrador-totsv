import { IsNotEmpty, MaxLength } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('unidades', { schema: 'patrimonio' })
export class Unidade {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamptz', nullable: true })
    created: Date | null;

    @Column({ type: 'timestamptz', nullable: true })
    updated: Date | null;

    @Column({ type: 'int8', nullable: true })
    database_id: number | null;

    @MaxLength(255, { message: 'O campo descrição deve ter no máximo 160 caracteres' })
    @IsNotEmpty({ message: 'O campo descrição é obrigatório' })
    @Column({ type: 'varchar', length: 160 })
    descricao: string;

    @Column({ type: 'varchar', length: 255, default: () => 'patrimonio.uuid_generate_v4()' })
    uuid: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    integracao_id: string | null;

    @Column({ type: 'bool', nullable: true })
    deleted: boolean | null;
}