import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tipo_natureza', { schema: 'patrimonio' })
export class TiposNatureza {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int8', nullable: true })
  database_id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  integracao_id: string | null;

  // --------------

  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @Column({ type: 'int8' })
  mascara_id: number;
}
