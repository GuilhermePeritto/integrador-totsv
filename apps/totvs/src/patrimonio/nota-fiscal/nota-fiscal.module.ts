import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotaFiscal } from './nota-fiscal.entity';
import { NotaFiscalService } from './nota-fiscal.service';

@Module({
  imports: [TypeOrmModule.forFeature([NotaFiscal])],
  providers: [NotaFiscalService],
  exports: [NotaFiscalService]
})
export class NotaFiscalModule { }
