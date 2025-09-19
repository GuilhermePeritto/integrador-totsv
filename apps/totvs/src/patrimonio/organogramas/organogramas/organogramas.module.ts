import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organograma } from './organogramas.entity';
import { OrganogramasService } from './organogramas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Organograma])],
  providers: [OrganogramasService],
  exports: [OrganogramasService]
})
export class OrganogramaModule { }
