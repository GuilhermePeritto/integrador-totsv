import { IsNotEmpty } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('estado_conservacao', { schema: 'patrimonio' })
export class EstadoConservacao {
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

  @IsNotEmpty({ message: 'O campo descricao é obrigatório' })
  @Column({ type: 'varchar', length: 255, nullable: true })
  descricao: string | null;

  @Column({ type: 'int8', nullable: true })
  percentual_conservacao: number | null;

  @Column({ type: 'bool', nullable: true })
  last_saved_by_integration: boolean | null;
}
