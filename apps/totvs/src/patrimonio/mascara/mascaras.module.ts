import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mascara } from './mascaras.entity';
import { MascarasService } from './mascaras.service';

@Module({
  imports: [TypeOrmModule.forFeature([Mascara])],
  providers: [MascarasService],
  exports: [MascarasService]
})
export class MascarasModule { }
