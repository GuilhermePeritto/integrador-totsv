import { Module } from '@nestjs/common';
import { ProdutosCaracteristicasService } from './produtos-caracteristicas.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdutoCaracteristica } from './produtos-caracteristicas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProdutoCaracteristica])],
  providers: [ProdutosCaracteristicasService],
  exports: [ProdutosCaracteristicasService],
})
export class ProdutosCaracteristicasModule {}
