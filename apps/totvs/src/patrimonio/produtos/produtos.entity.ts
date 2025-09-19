import { IsNotEmpty } from 'class-validator';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, } from 'typeorm';

@Entity('produtos', { schema: 'patrimonio' })
export class Produto {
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

  @IsNotEmpty({ message: 'O campo descrição do produto é obrigatório' })
  @Column({ type: 'varchar', length: 1000, nullable: true })
  descricao: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  referencia: string;
}
