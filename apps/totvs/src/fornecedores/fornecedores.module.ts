import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TotvsFornecedoresService } from './fornecedores.service';
import { TotvsRequestModule } from '../request/request.module';
import { FornecedorService } from '../patrimonio/fornecedor/fornecedor.service';
import { ErrosService } from '../erros/erros.service';
import { Fornecedor } from '../patrimonio/fornecedor/fornecedor.entity';

@Module({
  imports: [
    TotvsRequestModule,
    TypeOrmModule.forFeature([Fornecedor])
  ],
  providers: [TotvsFornecedoresService, FornecedorService, ErrosService],
  exports: [TotvsFornecedoresService],
})
export class TotvsFornecedoresModule {}


