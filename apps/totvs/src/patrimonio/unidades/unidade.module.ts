import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unidade } from './unidade.entity';
import { UnidadeService } from './unidade.service';

@Module({
    imports: [TypeOrmModule.forFeature([Unidade])],
    providers: [UnidadeService],
    exports: [UnidadeService]
})
export class UnidadeModule { }
