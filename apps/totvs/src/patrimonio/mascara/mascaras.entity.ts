import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('mascara', { schema: 'patrimonio' })
export class Mascara {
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

    @Column({ type: 'varchar', length: 255 })
    mascara: string;

    @Column({ type: 'varchar', length: 255 })
    descricao: string;

    @Column({ type: 'int8', nullable: true })
    depreciacao_anual: number;

    @Column({ type: 'int8', nullable: true })
    valor_residual: number;

    @Column({ type: 'int8', nullable: true })
    vida_util: number;

    @Column({ type: 'int8', nullable: true })
    tipo_bem_id: number;

    @Column({ type: 'int8', nullable: true })
    metodo_depreciacao_id: number;

    @Column({ type: 'bool', nullable: true })
    consome_combustivel: boolean;

    @Column({ type: 'int8', nullable: true })
    quantidade_produzida: number;
}