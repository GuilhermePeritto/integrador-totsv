import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposNatureza } from './tipos-natureza.entity';
import { TiposNaturezaService } from './tipos-natureza.service';

@Module({
  imports: [TypeOrmModule.forFeature([TiposNatureza])],
  providers: [TiposNaturezaService],
  exports: [TiposNaturezaService],
})
export class TiposNaturezaModule {}
