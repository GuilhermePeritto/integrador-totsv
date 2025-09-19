import { Injectable, Logger } from '@nestjs/common';
import { TotvsBaseIntegracaoService } from '../totvs-base-integracao.service';
import { TotvsRequestService } from '../request/request.service';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { RegistroIntegracaoTotvs } from '../dtos/registro-integracao-totvs.dto';
import { PatrimonioInputDTO, PatrimonioOutputDTO, PatrimonioDTO } from './dtos/patrimonio.input.dto';
import { PatrimoniosService } from '../patrimonio/patrimonios/patrimonios.service';
import { Patrimonio } from '../patrimonio/patrimonios/patrimonios.entity';
import { CompararObjeto } from '../../comparar-objetos';
import { ErrosService } from '../erros/erros.service';

@Injectable()
export class TotvsPatrimoniosService extends TotvsBaseIntegracaoService {
  protected readonly path = 'Patrimonio/IntegrarPatrimonio';

  constructor(
    private readonly totvsRequest: TotvsRequestService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly patrimoniosService: PatrimoniosService,
    private readonly errosService: ErrosService,
  ) {
    super();
  }

  public mapear(registros: RegistroIntegracaoTotvs[]): PatrimonioInputDTO[] {
    return (registros ?? [])
      .filter(r => r.codigoDoPatrimonio)
      .map(r => ({
        codigoDoPatrimonio: r.codigoDoPatrimonio,
        patrimonio: r.patrimonio,
        descricao: r.descricao,
        dataDeAquisicao: r.dataDeAquisicao,
        codigoFornecedor: r.codigoFornecedor ?? '',
        codigoLocal: r.codigoLocal ?? '',
        codigoDoGrupo: r.codigoDoGrupo ?? '',
        descricaoDoGrupo: r.descricaoDoGrupo ?? '',
        valorDeAquisicao: (r.valorDeAquisicao ?? 0).toString(),
        depreciacaoAcumuladaInicial: (r.depreciacaoAcumuladaInicial ?? 0).toString(),
        valorBaseDeDepreciacao: (r.valorBaseDeDepreciacao ?? 0).toString(),
        saldoResidual: (r.saldoResidual ?? 0).toString(),
      }));
  }

  protected async consultar(): Promise<void> {
    // fluxo legacy opcional no futuro
  }

  protected async processar(dados: PatrimonioInputDTO[]): Promise<void> {
    if (!dados || !dados.length) return;
    
    const { paraCriar, paraAtualizar } = await this.verificarNecessidadeAtualizacao(dados);
    
    Logger.log(`Patrimônios - Total: ${dados.length}, Criar: ${paraCriar.length}, Atualizar: ${paraAtualizar.length}`, this.path);
    
    // Processar itens para criar
    await this.processarLote(paraCriar, 'criar');
    
    // Processar itens para atualizar
    await this.processarLote(paraAtualizar, 'atualizar');
  }

  private async verificarNecessidadeAtualizacao(dados: PatrimonioInputDTO[]): Promise<{
    paraCriar: PatrimonioInputDTO[];
    paraAtualizar: PatrimonioInputDTO[];
  }> {
    const paraCriar: PatrimonioInputDTO[] = [];
    const paraAtualizar: PatrimonioInputDTO[] = [];

    // Extrair integracaoIds dos dados
    const integracaoIds = dados.map(item => item.codigoDoPatrimonio).filter(id => id);

    // Buscar patrimônios existentes na API usando GET com integracaoIds
    const patrimoniosExistentes = await this.buscarPatrimoniosExistentes(integracaoIds);

    for (const item of dados) {
      const patrimonioExistente = patrimoniosExistentes.find(
        p => p.integracaoId === item.codigoDoPatrimonio
      );

      if (!patrimonioExistente) {
        // Patrimônio não existe, precisa criar
        paraCriar.push(item);
      } else {
        // Verificar se precisa atualizar
        const precisaAtualizar = this.verificarSePrecisaAtualizar(item, patrimonioExistente);
        if (precisaAtualizar) {
          paraAtualizar.push(item);
        }
      }
    }

    return { paraCriar, paraAtualizar };
  }

  private async buscarPatrimoniosExistentes(integracaoIds: string[]): Promise<any[]> {
    try {
      const response: any = await this.patrimonioRequestService.buscarRegistrosExistentes(process.env.INTEGRACAO_API_PATRIMONIO, integracaoIds);
      return response?.content?.resultList || [];
    } catch (e) {
      Logger.warn('Erro ao buscar patrimônios existentes na API', this.path);
      try { await this.errosService.erroReceberPatrimonioItem(null, null, e?.message ?? 'Erro ao buscar patrimônios existentes'); } catch {}
      return [];
    }
  }

  private verificarSePrecisaAtualizar(input: PatrimonioInputDTO, existente: any): boolean {
    // Converter input para formato da API para comparação
    const dadosParaComparar = {
      // Campos básicos
      dataAquisicao: input.dataDeAquisicao,
      observacao: input.descricao,
      
      // Valores financeiros
      valorAquisicao: parseFloat(input.valorDeAquisicao) || 0,
      valorDepreciavel: parseFloat(input.valorBaseDeDepreciacao) || 0,
      valorLiquidoContabil: parseFloat(input.valorBaseDeDepreciacao) || 0,
      
      // Data de início de depreciação
      dataInicioDepreciacao: input.dataDeAquisicao,
      
      // Associações por integracaoId
      fornecedorIntegracaoId: input.codigoFornecedor || null,
      localizacaoInicialIntegracaoId: input.codigoLocal || null,
      
      // Produto/Descrição
      produtoDescricao: input.descricao,
    };

    const dadosExistentes = {
      // Campos básicos
      dataAquisicao: existente.dataAquisicao,
      observacao: existente.observacao,
      
      // Valores financeiros
      valorAquisicao: existente.valorAquisicao,
      valorDepreciavel: existente.valorDepreciavel,
      valorLiquidoContabil: existente.valorLiquidoContabil,
      
      // Data de início de depreciação
      dataInicioDepreciacao: existente.dataInicioDepreciacao,
      
      // Associações por integracaoId
      fornecedorIntegracaoId: existente.fornecedor?.integracaoId || null,
      localizacaoInicialIntegracaoId: existente.localizacaoInicial?.integracaoId || null,
      
      // Produto/Descrição
      produtoDescricao: existente.produtoCaracteristica?.produto?.descricao || null,
    };

    // Usar CompararObjeto para verificar diferenças
    const diferenca = CompararObjeto.diferenca(dadosExistentes, dadosParaComparar) ?? {};
    
    // Se há diferença, precisa atualizar
    return Object.keys(diferenca).length > 0;
  }

  private async processarLote(dados: PatrimonioInputDTO[], tipo: 'criar' | 'atualizar'): Promise<void> {
    if (!dados || !dados.length) return;
    
    const lotes = [...dados];
    while (lotes.length) {
      const item = lotes.pop();
      try {
        const outputDTO = PatrimonioDTO.TotvsToAtualiza(item);
        await this.patrimonioRequestService.httpPost(process.env.INTEGRACAO_API_PATRIMONIO, outputDTO);
        Logger.log(`Patrimônio ${tipo === 'criar' ? 'criado' : 'atualizado'}: ${item.codigoDoPatrimonio}`, this.path);
      } catch (e) {
        Logger.warn(`Falha ao ${tipo} patrimônio ${item.codigoDoPatrimonio}: ${e.message}`);
        const descricaoItem = `${item.codigoDoPatrimonio} - ${item.descricao}`;
        try { await this.errosService.erroEnviarPatrimonioItem(descricaoItem, item.codigoDoPatrimonio, e.message); } catch {}
      }
    }
  }
}


