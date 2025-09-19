import { Module } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produtos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Produto])],
  providers: [ProdutosService],
  exports: [ProdutosService],
})
export class ProdutosModule {}
