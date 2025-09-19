import { Module } from '@nestjs/common';
import { ResponsavelService } from './responsavel.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Responsavel } from './responsavel.entity';
import { ResponsavelController } from './responsavel.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Responsavel])],
  providers: [ResponsavelService],
  exports: [ResponsavelService],
  controllers: [ResponsavelController],
})
export class ResponsavelModule {}
