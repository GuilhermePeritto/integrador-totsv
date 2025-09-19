import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { Patrimonio } from './patrimonios.entity';

@Entity('garantias', { schema: 'patrimonio' })
export class Garantia {
    @PrimaryGeneratedColumn()
    id: number;

    @CreateDateColumn({ type: 'timestamptz', nullable: true })
    created: Date;

    @Column({ type: 'varchar', length: 255, nullable: true })
    created_by: string;

    @UpdateDateColumn({ type: 'timestamptz', nullable: true })
    updated: Date;

    @Column({ type: 'varchar', length: 255, nullable: true })
    updated_by: string;

    @Column({ type: 'int8', nullable: true })
    database_id: number;

    @Column({ type: 'date', nullable: true })
    data_inicial: string;

    @Column({ type: 'date', nullable: true })
    data_final: string;

    @Column({ type: 'varchar', nullable: true })
    numero: string;

    @Column({ type: 'varchar', nullable: true })
    situacao: string;

    @ManyToOne(() => Patrimonio, {
        orphanedRowAction: 'delete',
        nullable: false,
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'patrimonio_id' })
    patrimonio: Patrimonio;
}
