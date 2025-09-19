import { Injectable, Logger } from '@nestjs/common';
import { TotvsBaseIntegracaoService } from '../totvs-base-integracao.service';
import { TotvsRequestService } from '../request/request.service';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { RegistroIntegracaoTotvs } from '../dtos/registro-integracao-totvs.dto';
import { LocalizacaoInputDTO, LocalizacaoOutputDTO, LocalizacaoDTO } from './dtos/localizacao.input.dto';
import { LocalizacoesService } from '../patrimonio/localizacoes/localizacoes.service';
import { Localizacao } from '../patrimonio/localizacoes/localizacoes.entity';
import { CompararObjeto } from '../../comparar-objetos';
import { ErrosService } from '../erros/erros.service';

@Injectable()
export class TotvsLocalizacoesService extends TotvsBaseIntegracaoService {
  protected readonly path = 'Localizacao/IntegrarLocalizacao';

  constructor(
    private readonly totvsRequest: TotvsRequestService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly localizacoesService: LocalizacoesService,
    private readonly errosService: ErrosService,
  ) {
    super();
  }

  public mapear(registros: RegistroIntegracaoTotvs[]): LocalizacaoInputDTO[] {
    const map = new Map<string, LocalizacaoInputDTO>();
    for (const r of registros ?? []) {
      if (r.codigoLocal && r.descricaoDoLocal) {
        map.set(r.codigoLocal, { codigoLocal: r.codigoLocal, descricaoDoLocal: r.descricaoDoLocal });
      }
    }
    return Array.from(map.values());
  }

  protected async consultar(): Promise<void> {
    // fluxo legacy opcional no futuro
  }

  protected async processar(dados: LocalizacaoInputDTO[]): Promise<void> {
    if (!dados || !dados.length) return;
    
    const { paraCriar, paraAtualizar } = await this.verificarNecessidadeAtualizacao(dados);
    
    Logger.log(`Localizações - Total: ${dados.length}, Criar: ${paraCriar.length}, Atualizar: ${paraAtualizar.length}`, this.path);
    
    // Processar itens para criar
    await this.processarLote(paraCriar, 'criar');
    
    // Processar itens para atualizar
    await this.processarLote(paraAtualizar, 'atualizar');
  }

  private async verificarNecessidadeAtualizacao(dados: LocalizacaoInputDTO[]): Promise<{
    paraCriar: LocalizacaoInputDTO[];
    paraAtualizar: LocalizacaoInputDTO[];
  }> {
    const paraCriar: LocalizacaoInputDTO[] = [];
    const paraAtualizar: LocalizacaoInputDTO[] = [];

    // Extrair integracaoIds dos dados
    const integracaoIds = dados.map(item => item.codigoLocal).filter(id => id);

    // Buscar localizações existentes na API usando POST com integracaoIds
    const localizacoesExistentes = await this.buscarLocalizacoesExistentes(integracaoIds);

    for (const item of dados) {
      const localizacaoExistente = localizacoesExistentes.find(
        l => l.integracaoId === item.codigoLocal
      );

      if (!localizacaoExistente) {
        // Localização não existe, precisa criar
        paraCriar.push(item);
      } else {
        // Verificar se precisa atualizar
        const precisaAtualizar = this.verificarSePrecisaAtualizar(item, localizacaoExistente);
        if (precisaAtualizar) {
          paraAtualizar.push(item);
        }
      }
    }

    return { paraCriar, paraAtualizar };
  }

  private async buscarLocalizacoesExistentes(integracaoIds: string[]): Promise<any[]> {
    try {
      const response: any = await this.patrimonioRequestService.buscarRegistrosExistentes(process.env.INTEGRACAO_API_LOCALIZACAO, integracaoIds);
      return response?.content?.resultList || [];
    } catch (e) {
      Logger.warn('Erro ao buscar localizações existentes na API', this.path);
      try { await this.errosService.erroReceberLocalizacoes(e?.message ?? 'Erro ao buscar localizações existentes'); } catch {}
      return [];
    }
  }

  private verificarSePrecisaAtualizar(input: LocalizacaoInputDTO, existente: any): boolean {
    // Converter input para formato da API para comparação
    const dadosParaComparar = {
      descricao: input.descricaoDoLocal,
    };

    const dadosExistentes = {
      descricao: existente.descricao,
    };

    // Usar CompararObjeto para verificar diferenças
    const diferenca = CompararObjeto.diferenca(dadosExistentes, dadosParaComparar) ?? {};
    
    // Se há diferença, precisa atualizar
    return Object.keys(diferenca).length > 0;
  }

  private async processarLote(dados: LocalizacaoInputDTO[], tipo: 'criar' | 'atualizar'): Promise<void> {
    if (!dados || !dados.length) return;
    
    const lotes = [...dados];
    while (lotes.length) {
      const item = lotes.pop();
      try {
        const outputDTO = LocalizacaoDTO.TotvsToAtualiza(item);
        await this.patrimonioRequestService.httpPost(process.env.INTEGRACAO_API_LOCALIZACAO, outputDTO);
        Logger.log(`Localização ${tipo === 'criar' ? 'criada' : 'atualizada'}: ${item.codigoLocal}`, this.path);
      } catch (e) {
        Logger.warn(`Falha ao ${tipo} localização ${item.codigoLocal}: ${e.message}`);
        const descricaoItem = `${item.codigoLocal} - ${item.descricaoDoLocal}`;
        try { await this.errosService.erroEnviarLocalizacao({ integracao_id: item.codigoLocal, descricao: item.descricaoDoLocal } as any, e.message); } catch {}
      }
    }
  }
}


