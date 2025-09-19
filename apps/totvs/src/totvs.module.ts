import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { ApiKeyMiddleware } from '../../../commons/middlewares/api-key.middleware';
import { AppController } from './app.controller';
import { ErrosModule } from './erros/erros.module';
import { FiltersModule } from './filters/filters.module';
import { TotvsLocalizacoesModule } from './localizacoes/localizacoes.module';
import { TotvsResponsaveisModule } from './responsaveis/responsaveis.module';
import { TotvsController } from './totvs.controller';
import { TotvsService } from './totvs.service';
import { EstadoConservacao } from './patrimonio/estado-conservacao/estado-conservacao.entity';
import { EstadoConservacaoModule } from './patrimonio/estado-conservacao/estado-conservacao.module';
import { Localizacao } from './patrimonio/localizacoes/localizacoes.entity';
import { LocalizacoesModule } from './patrimonio/localizacoes/localizacoes.module';
import { ConfiguracaoOrganograma } from './patrimonio/organogramas/configuracoes-organogramas/configuracoes-organogramas.entity';
import { Organograma } from './patrimonio/organogramas/organogramas/organogramas.entity';
import { Garantia } from './patrimonio/patrimonios/garantias.entity';
import { Patrimonio } from './patrimonio/patrimonios/patrimonios.entity';
import { PatrimoniosModule } from './patrimonio/patrimonios/patrimonios.module';
import { ProdutoCaracteristica } from './patrimonio/produtos-caracteristicas/produtos-caracteristicas.entity';
import { ProdutosCaracteristicasModule } from './patrimonio/produtos-caracteristicas/produtos-caracteristicas.module';
import { Produto } from './patrimonio/produtos/produtos.entity';
import { ProdutosModule } from './patrimonio/produtos/produtos.module';
import { Responsavel } from './patrimonio/responsavel/responsavel.entity';
import { ResponsavelModule } from './patrimonio/responsavel/responsavel.module';
import { TipoAquisicao } from './patrimonio/tipo-aquisicao/tipo-aquisicao.entity';
import { TipoAquisicaoModule } from './patrimonio/tipo-aquisicao/tipo-aquisicao.module';
import { TiposNatureza } from './patrimonio/tipos-natureza/tipos-natureza.entity';
import { TiposNaturezaModule } from './patrimonio/tipos-natureza/tipos-natureza.module';
import { Unidade } from './patrimonio/unidades/unidade.entity';
import { TotvsRequestModule } from './request/request.module';
import { ConfigsModule } from './configs/configs.module';
import { Mascara } from './patrimonio/mascara/mascaras.entity';
import { TipoBem } from './patrimonio/tipo-bem/tipo-bem.entity';
import { MetodoDepreciacao } from './patrimonio/metodo-depreciacao/metodo-depreciacao.entity';
import { Fornecedor } from './patrimonio/fornecedor/fornecedor.entity';
import { FornecedorModule } from './patrimonio/fornecedor/fornecedor.module';
import { NotaFiscal } from './patrimonio/nota-fiscal/nota-fiscal.entity';
import { Tag } from './patrimonio/tag/tag.entity';
import { TotvsFornecedoresModule } from './fornecedores/fornecedores.module';
import { TotvsMascarasModule } from './mascaras/mascaras.module';
import { TotvsPatrimoniosModule } from './patrimonios/patrimonios.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '/public'),
      serveRoot: '/public',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_DATABASE,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      logging: process.env.DB_ENABLE_LOG == 'true',
      entities: [
        Unidade,
        Responsavel,
        Localizacao,
        TipoAquisicao,
        EstadoConservacao,
        Patrimonio,
        Produto,
        ProdutoCaracteristica,
        TiposNatureza,
        Garantia,
        ConfiguracaoOrganograma,
        Organograma,
        Mascara,
        TipoBem,
        MetodoDepreciacao,
        Fornecedor,
        NotaFiscal,
        Tag,
      ],
      synchronize: false,
    }),
    TotvsRequestModule,
    TotvsResponsaveisModule,
    TotvsLocalizacoesModule,
    ScheduleModule.forRoot(),
    LocalizacoesModule,
    TipoAquisicaoModule,
    EstadoConservacaoModule,
    ResponsavelModule,
    PatrimoniosModule,
    ProdutosModule,
    ProdutosCaracteristicasModule,
    TiposNaturezaModule,
    FornecedorModule,
    FiltersModule,
    ErrosModule,
    ConfigsModule,
    TotvsFornecedoresModule,
    TotvsMascarasModule,
    TotvsPatrimoniosModule,
  ],
  controllers: [TotvsController, AppController],
  providers: [TotvsService],
})
export class TotvsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(ApiKeyMiddleware)
      .exclude(
        'docs/openapi',
        'docs/logo',
        'docs/swagger',
        'docs',
        '/application/health',
      )
      .forRoutes('*');
  }
}
