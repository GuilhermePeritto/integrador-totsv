import { Injectable, Logger } from '@nestjs/common';
import { TotvsBaseIntegracaoService } from '../totvs-base-integracao.service';
import { TotvsRequestService } from '../request/request.service';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { RegistroIntegracaoTotvs } from '../dtos/registro-integracao-totvs.dto';
import { MascaraInputDTO, MascaraOutputDTO, MascaraDTO } from './dtos/mascara.input.dto';
import { MascarasService } from '../patrimonio/mascara/mascaras.service';
import { Mascara } from '../patrimonio/mascara/mascaras.entity';
import { CompararObjeto } from '../../comparar-objetos';
import { ErrosService } from '../erros/erros.service';

@Injectable()
export class TotvsMascarasService extends TotvsBaseIntegracaoService {
  protected readonly path = 'Mascara/IntegrarMascara';

  constructor(
    private readonly totvsRequest: TotvsRequestService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly mascarasService: MascarasService,
    private readonly errosService: ErrosService,
  ) {
    super();
  }

  public mapear(registros: RegistroIntegracaoTotvs[]): MascaraInputDTO[] {
    const map = new Map<string, MascaraInputDTO>();
    for (const r of registros ?? []) {
      if (r.codigoDoGrupo) {
        map.set(r.codigoDoGrupo, {
          codigoDoGrupo: r.codigoDoGrupo,
          descricaoDoGrupo: r.descricaoDoGrupo ?? r.codigoDoGrupo,
          idDoGrupo: r.idDoGrupo ?? r.codigoDoGrupo,
        });
      }
    }
    return Array.from(map.values());
  }

  protected async consultar(): Promise<void> {
    // fluxo legacy opcional no futuro
  }

  protected async processar(dados: MascaraInputDTO[]): Promise<void> {
    if (!dados || !dados.length) return;
    
    const { paraCriar, paraAtualizar } = await this.verificarNecessidadeAtualizacao(dados);
    
    Logger.log(`Máscaras - Total: ${dados.length}, Criar: ${paraCriar.length}, Atualizar: ${paraAtualizar.length}`, this.path);
    
    // Processar itens para criar
    await this.processarLote(paraCriar, 'criar');
    
    // Processar itens para atualizar
    await this.processarLote(paraAtualizar, 'atualizar');
  }

  private async verificarNecessidadeAtualizacao(dados: MascaraInputDTO[]): Promise<{
    paraCriar: MascaraInputDTO[];
    paraAtualizar: MascaraInputDTO[];
  }> {
    const paraCriar: MascaraInputDTO[] = [];
    const paraAtualizar: MascaraInputDTO[] = [];

    // Extrair integracaoIds dos dados
    const integracaoIds = dados.map(item => item.idDoGrupo).filter(id => id);

    // Buscar máscaras existentes na API usando GET com integracaoIds
    const mascarasExistentes = await this.buscarMascarasExistentes(integracaoIds);

    for (const item of dados) {
      const mascaraExistente = mascarasExistentes.find(
        m => m.integracaoId === item.idDoGrupo
      );

      if (!mascaraExistente) {
        // Máscara não existe, precisa criar
        paraCriar.push(item);
      } else {
        // Verificar se precisa atualizar
        const precisaAtualizar = this.verificarSePrecisaAtualizar(item, mascaraExistente);
        if (precisaAtualizar) {
          paraAtualizar.push(item);
        }
      }
    }

    return { paraCriar, paraAtualizar };
  }

  private async buscarMascarasExistentes(integracaoIds: string[]): Promise<any[]> {
    try {
      const response: any = await this.patrimonioRequestService.buscarRegistrosExistentes(process.env.INTEGRACAO_API_MASCARA, integracaoIds);
      return response?.content?.resultList || [];
    } catch (e) {
      Logger.warn('Erro ao buscar máscaras existentes na API', this.path);
      try { await this.errosService.erroReceberMascaras(e?.message ?? 'Erro ao buscar máscaras existentes'); } catch {}
      return [];
    }
  }

  private verificarSePrecisaAtualizar(input: MascaraInputDTO, existente: any): boolean {
    // Converter input para formato da API para comparação
    const dadosParaComparar = {
      mascaraContabil: input.codigoDoGrupo,
      descricao: input.descricaoDoGrupo,
    };

    const dadosExistentes = {
      mascaraContabil: existente.mascaraContabil,
      descricao: existente.descricao,
    };

    // Usar CompararObjeto para verificar diferenças
    const diferenca = CompararObjeto.diferenca(dadosExistentes, dadosParaComparar) ?? {};
    
    // Se há diferença, precisa atualizar
    return Object.keys(diferenca).length > 0;
  }

  private async processarLote(dados: MascaraInputDTO[], tipo: 'criar' | 'atualizar'): Promise<void> {
    if (!dados || !dados.length) return;
    
    const lotes = [...dados];
    while (lotes.length) {
      const item = lotes.pop();
      try {
        const outputDTO = MascaraDTO.TotvsToAtualiza(item);
        await this.patrimonioRequestService.httpPost(process.env.INTEGRACAO_API_MASCARA, outputDTO);
        Logger.log(`Máscara ${tipo === 'criar' ? 'criada' : 'atualizada'}: ${item.codigoDoGrupo}`, this.path);
      } catch (e) {
        Logger.warn(`Falha ao ${tipo} máscara ${item.codigoDoGrupo}: ${e.message}`);
        const descricaoItem = `${item.idDoGrupo} - ${item.descricaoDoGrupo}`;
        try { await this.errosService.erroEnviarMascara(descricaoItem, item.idDoGrupo, e.message); } catch {}
      }
    }
  }
}


