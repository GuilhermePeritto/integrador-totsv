import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('fornecedores', { schema: 'patrimonio' })
export class Fornecedor {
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
    nome: string;

    @Column({ type: 'varchar', length: 255 })
    razao_social: string;

    @Column({ type: 'varchar', length: 255 })
    nome_fantasia: string;

    @Column({ type: 'varchar', length: 255 })
    telefone: string;

    @Column({ type: 'varchar', length: 255 })
    email: string;

    @Column({ type: 'varchar', length: 255 })
    cnpj: string;

    @Column({ type: 'varchar', length: 255 })
    cpf: string;

    @Column({ type: 'varchar', length: 255 })
    inscricao_estadual: string;

    @Column({ type: 'varchar', length: 255 })
    inscricao_municipal: string;

    @Column({ type: 'varchar', length: 255 })
    bairro: string;

    @Column({ type: 'varchar', length: 255 })
    logradouro: string;

    @Column({ type: 'varchar', length: 255 })
    numero: string;

    @Column({ type: 'varchar', length: 255 })
    compl_endereco: string;

    @Column({ type: 'varchar', length: 255 })
    cep: string;
}