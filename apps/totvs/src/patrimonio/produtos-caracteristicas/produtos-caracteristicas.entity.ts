import { Type } from 'class-transformer';
import { IsNotEmpty, ValidateNested } from 'class-validator';
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Produto } from '../produtos/produtos.entity';

@Entity('produtos_caracteriscas', { schema: 'patrimonio' })
export class ProdutoCaracteristica {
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

  @Column({ type: 'varchar', length: 255, nullable: true })
  caracteristica1: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  caracteristica2: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  caracteristica3: string;

  @Column({ type: 'int8', nullable: true })
  database_id: number;

  @Column({ type: 'int8', nullable: true })
  produto_id: number;

  @Type(() => Produto)
  @ValidateNested()
  @IsNotEmpty({ message: 'O campo produto é obrigatório' })
  @OneToOne(() => Produto, { cascade: true, eager: true })
  @JoinColumn({ name: 'produto_id' })
  produto: Produto;

  @Column({ type: 'varchar', length: 50, nullable: true })
  referencia: string;

  @Column({ type: 'numeric', precision: 19, scale: 2, nullable: true })
  serial: number;

  @Column({ type: 'bool', nullable: true })
  integrado: boolean;

  @Column({ type: 'bool', nullable: true })
  deleted: boolean;
}
