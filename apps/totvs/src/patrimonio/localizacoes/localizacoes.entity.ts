import { Type } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('localizacoes', { schema: 'patrimonio' })
export class Localizacao {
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
  needs_integration: boolean | null;

  @IsNotEmpty({ message: 'O campo descrição é obrigatório' })
  @Column({ type: 'varchar', length: 255 })
  descricao: string;

  @Column({ type: 'int8', nullable: true })
  unidade_id: number | null;

  @Type(() => Localizacao)
  @ManyToOne(() => Localizacao)
  @JoinColumn({ name: 'localizacao_pai_id' })
  localizacaoPai: Localizacao;

  @Column({ type: 'bool', nullable: true })
  possui_itens: boolean | null;

  @Column({ type: 'int8', nullable: true })
  responsavel_id: number | null;

  @Column({ type: 'bool', nullable: true })
  deleted: boolean | null;

  @Column({
    type: 'varchar',
    length: 255,
    default: () => 'patrimonio.uuid_generate_v4()',
  })
  uuid: string;

  @Column({ type: 'int8', nullable: true })
  codigo_contabil: number | null;

  @Column({ type: 'int8', nullable: true })
  ordem_hierarquica: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  integracao_id: string | null;

  @Column({ type: 'bool', nullable: true })
  last_saved_by_integration: boolean | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  bairro: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  cep: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  compl_endereco: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  logradouro: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  numero: string | null;

  @Column({ type: 'int8', nullable: true })
  cidade_id: number | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', length: 16, nullable: true })
  telefone: string | null;

  @Column({ type: 'int8', nullable: true })
  nivel: number | null;

  @Column({ type: 'int8', nullable: true })
  organograma_id: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  celular: string | null;
}
