import { Type } from 'class-transformer';
import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, } from 'typeorm';
import { Localizacao } from '../localizacoes/localizacoes.entity';
import { Organograma } from '../organogramas/organogramas/organogramas.entity';
import { ProdutoCaracteristica } from '../produtos-caracteristicas/produtos-caracteristicas.entity';
import { Responsavel } from '../responsavel/responsavel.entity';
import { Unidade } from '../unidades/unidade.entity';
import { Garantia } from './garantias.entity';

@Entity('patrimonios', { schema: 'patrimonio' })
export class Patrimonio {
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

    @Column({ type: 'date', nullable: true })
    data_aquisicao: Date;

    @Column({ type: 'date', nullable: true })
    data_operacao: Date;

    @Column({ type: 'int8', nullable: true })
    database_id: number;

    @Type(() => Unidade)
    @ManyToOne(() => Unidade)
    @JoinColumn({ name: 'unidade_id' })
    unidade: Unidade;

    @Column({ type: 'int8', nullable: true })
    unidade_id: number;

    @Column()
    numero_tombamento: number;

    @Column({ type: 'varchar', length: 255, nullable: true })
    integracao_id: string | null;

    @Column({ type: 'text', nullable: true })
    observacao: string;

    @Column({ type: 'int8', nullable: true })
    produto_caracteristica_id: number;

    @IsNotEmpty({ message: 'O campo produto_caracteristica é obrigatório' })
    @ValidateNested()
    @Type(() => ProdutoCaracteristica)
    @OneToOne(() => ProdutoCaracteristica, { cascade: true, eager: true })
    @JoinColumn({ name: 'produto_caracteristica_id' })
    produtoCaracteristica: ProdutoCaracteristica;

    @Type(() => Localizacao)
    @ManyToOne(() => Localizacao)
    @JoinColumn({ name: 'localizacao_inicial_id' })
    localizacaoInicial: Localizacao;

    @Type(() => Responsavel)
    @ManyToOne(() => Responsavel)
    @JoinColumn({ name: 'responsavel_id' })
    responsavel: Responsavel;

    @OneToMany(() => Garantia, (garantia) => garantia.patrimonio, {
        cascade: true,
        nullable: true,
    })
    garantias: Garantia[];

    @Column({ type: 'int8', nullable: true })
    tipo_natureza_id: number;

    @Column({ type: 'int8', nullable: true })
    tipo_aquisicao_id: number;

    @Column({ type: 'int8', nullable: true })
    estado_conservacao_id: number;

    @Column({ type: 'int8', nullable: true })
    responsavel_id: number;

    @Column({ type: 'int8', nullable: true })
    localizacao_inicial_id: number;

    @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
    valor: number;

    @Column({ type: 'varchar', length: 255, nullable: true })
    situacao: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    conservacao: string;

    @Column({ type: 'date', nullable: true })
    data_inicio_depreciacao: Date;

    @Column({
        type: 'numeric',
        precision: 19,
        scale: 2,
        nullable: true,
        transformer: {
            from: (value) => Number(value),
            to: (value) => value,
        },
    })
    valor_aquisicao: number;

    @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
    valor_depreciavel: number;

    @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
    valor_liquido_contabil: number;

    @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
    valor_residual: number;

    @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
    valor_depreciado: number;

    @Column({ type: 'bool', nullable: true })
    last_saved_by_integration: boolean;

    @Column({ type: 'bool', nullable: true })
    deleted: boolean | null;

    @Column({ type: 'bool', nullable: true })
    needs_integration: boolean | null;

    @Type(() => Organograma)
    @ManyToOne(() => Organograma)
    @JoinColumn({ name: 'organograma_id' })
    organograma: Organograma;

    @Column({ type: 'int8', nullable: true })
    fornecedor_id: number;

    @Type(() => Responsavel)
    @ManyToOne(() => Responsavel)
    @JoinColumn({ name: 'responsavelusuariobem_id' })
    usuarioBem: Responsavel;
}