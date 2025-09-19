import { IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('organograma', { schema: 'patrimonio' })
export class Organograma {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamptz', nullable: true })
    created: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    created_by: string | null;

    @Column({ type: 'timestamptz', nullable: true })
    updated: Date | null;

    @Column({ type: 'varchar', length: 255, nullable: true })
    updated_by: string | null;

    @Column({ type: 'int8', nullable: true })
    database_id: number | null;

    @Column({ type: 'bool', nullable: true })
    deleted: boolean | null;

    @Column({ type: 'varchar', length: 255, default: () => 'patrimonio.uuid_generate_v4()' })
    uuid: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    integracao_id: string | null;

    @Column({ type: 'bool', nullable: true })
    last_saved_by_integration: boolean | null;

    // --------------

    @IsNotEmpty({ message: 'O campo descrição é obrigatório' })
    @Column({ type: 'varchar', length: 255 })
    descricao: string;

    @Column({ type: 'varchar', length: 255 })
    numero: string;

    @Column({ type: 'varchar', length: 255 })
    numeroformatado: string;

    @Column({ type: 'varchar', length: 255 })
    numeroformatadoreduzido: string;

    @Column({ type: 'int8', nullable: true })
    nivel: number;

    @Column({ type: 'bool', nullable: true })
    ativo: boolean | null;

    @Column({ type: 'int8', nullable: true })
    configuracao_organograma_id: number;
}