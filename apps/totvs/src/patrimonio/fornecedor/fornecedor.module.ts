import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fornecedor } from './fornecedor.entity';
import { FornecedorService } from './fornecedor.service';

@Module({
    imports: [TypeOrmModule.forFeature([Fornecedor])],
    providers: [FornecedorService],
    exports: [FornecedorService]
})
export class FornecedorModule { }
