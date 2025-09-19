import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tipo_aquisicao', { schema: 'patrimonio' })
export class TipoAquisicao {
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

  @Column({ type: 'varchar', length: 255, nullable: true })
  integracao_id: string | null;

  @Column({
    type: 'varchar',
    length: 255,
    default: () => 'patrimonio.uuid_generate_v4()',
  })
  uuid: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  classificacao: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descricao: string | null;

  @Column({ type: 'bool', nullable: true })
  last_saved_by_integration: boolean | null;
}
