import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoBem } from './tipo-bem.entity';
import { TipoBemService } from './tipo-bem.service';

@Module({
  imports: [TypeOrmModule.forFeature([TipoBem])],
  providers: [TipoBemService],
  exports: [TipoBemService]
})
export class TipoBemModule { }
