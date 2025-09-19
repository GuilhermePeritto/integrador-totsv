import { IsNotEmpty, Max, MaxLength } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('responsavel', { schema: 'patrimonio' })
export class Responsavel {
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

  @IsNotEmpty({ message: 'O campo cpf é obrigatório' })
  @MaxLength(11, { message: 'O campo cpf deve ter no máximo 11 caracteres' })
  @Column({ type: 'varchar', length: 11 })
  cpf: string;

  @Column({ type: 'int8', nullable: true })
  database_id: number | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  funcao: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  matricula: string | null;

  @MaxLength(255, { message: 'O campo nome deve ter no máximo 255 caracteres' })
  @IsNotEmpty({ message: 'O campo nome é obrigatório' })
  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @Column({ type: 'bool', nullable: true })
  deleted: boolean | null;

  @Column({
    type: 'varchar',
    length: 255,
    default: () => 'patrimonio.uuid_generate_v4()',
  })
  uuid: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  integracao_id: string | null;

  @Column({ type: 'bool', nullable: true })
  last_saved_by_integration: boolean | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  celular: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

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

  @Column({ type: 'varchar', length: 255, nullable: true })
  site: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  telefone: string | null;

  @Column({ type: 'int8', nullable: true })
  cidade_id: number | null;
}
