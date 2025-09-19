import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('nota_fiscal', { schema: 'patrimonio' })
export class NotaFiscal {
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

    // --------------

    @Column({ type: 'varchar', length: 255 })
    numero: string;
}