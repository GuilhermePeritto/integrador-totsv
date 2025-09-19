import { Injectable, Logger } from '@nestjs/common';
import { TotvsBaseIntegracaoService } from '../totvs-base-integracao.service';
import { TotvsRequestService } from '../request/request.service';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { RegistroIntegracaoTotvs } from '../dtos/registro-integracao-totvs.dto';
import { ResponsavelInputDTO, ResponsavelOutputDTO, ResponsavelDTO } from './dtos/responsavel.input.dto';
import { ResponsavelService } from '../patrimonio/responsavel/responsavel.service';
import { Responsavel } from '../patrimonio/responsavel/responsavel.entity';
import { CompararObjeto } from '../../comparar-objetos'; 
import { ErrosService } from '../erros/erros.service';

@Injectable()
export class TotvsResponsaveisService extends TotvsBaseIntegracaoService {
  protected readonly path = 'Responsavel/IntegrarResponsavel';

  constructor(
    private readonly totvsRequest: TotvsRequestService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly responsavelService: ResponsavelService,
    private readonly errosService: ErrosService,
  ) {
    super();
  }

  // mapeia o payload único para DTOs desta entidade
  public mapear(registros: RegistroIntegracaoTotvs[]): ResponsavelInputDTO[] {
    const result: ResponsavelInputDTO[] = [];
    const seen = new Set<string>();
    for (const r of registros ?? []) {
      const codigo = r.codigoResponsavel ?? '';
      const nome = r.nomeResponsavel ?? 'Indefinido';
      const doc = r.numeroDoDocumento ?? '';
      if (!codigo && !nome) continue;
      if (codigo && seen.has(codigo)) continue;
      if (codigo) seen.add(codigo);
      result.push({ nomeResponsavel: nome, numeroDoDocumento: doc, codigoResponsavel: codigo });
    }
    return result;
  }

  // sobrecarga: integrar() chama a origem; integrar(dtos) processa os dados já mapeados
  protected async consultar(): Promise<void> {
    // fluxo legacy: consultar na origem (se necessário no futuro)
  }

  protected async processar(dados: ResponsavelInputDTO[]): Promise<void> {
    if (!dados || !dados.length) return;
    
    const { paraCriar, paraAtualizar } = await this.verificarNecessidadeAtualizacao(dados);
    
    Logger.log(`Responsáveis - Total: ${dados.length}, Criar: ${paraCriar.length}, Atualizar: ${paraAtualizar.length}`, this.path);
    
    // Processar itens para criar
    await this.processarLote(paraCriar, 'criar');
    
    // Processar itens para atualizar
    await this.processarLote(paraAtualizar, 'atualizar');
  }

  private async verificarNecessidadeAtualizacao(dados: ResponsavelInputDTO[]): Promise<{
    paraCriar: ResponsavelInputDTO[];
    paraAtualizar: ResponsavelInputDTO[];
  }> {
    const paraCriar: ResponsavelInputDTO[] = [];
    const paraAtualizar: ResponsavelInputDTO[] = [];

    // Extrair integracaoIds dos dados
    const integracaoIds = dados.map(item => item.codigoResponsavel).filter(id => id);

    // Buscar responsáveis existentes na API usando POST com integracaoIds
    const responsaveisExistentes = await this.buscarResponsaveisExistentes(integracaoIds);

    for (const item of dados) {
      const responsavelExistente = responsaveisExistentes.find(
        r => r.integracaoId === item.codigoResponsavel
      );

      if (!responsavelExistente) {
        // Responsável não existe, precisa criar
        paraCriar.push(item);
      } else {
        // Verificar se precisa atualizar
        const precisaAtualizar = this.verificarSePrecisaAtualizar(item, responsavelExistente);
        if (precisaAtualizar) {
          paraAtualizar.push(item);
        }
      }
    }

    return { paraCriar, paraAtualizar };
  }

  private async buscarResponsaveisExistentes(integracaoIds: string[]): Promise<any[]> {
    try {
      const response: any = await this.patrimonioRequestService.buscarRegistrosExistentes(process.env.INTEGRACAO_API_RESPONSAVEL, integracaoIds);
      return response?.content?.resultList || [];
    } catch (e) {
      Logger.warn('Erro ao buscar responsáveis existentes na API', this.path);
      try { await this.errosService.erroReceberResponsaveis(e?.message ?? 'Erro ao buscar responsáveis existentes'); } catch {}
      return [];
    }
  }

  private verificarSePrecisaAtualizar(input: ResponsavelInputDTO, existente: any): boolean {
    // Converter input para formato da API para comparação
    const dadosParaComparar = {
      nome: input.nomeResponsavel,
      cpf: input.numeroDoDocumento,
    };

    const dadosExistentes = {
      nome: existente.nome,
      cpf: existente.cpf,
    };

    // Usar CompararObjeto para verificar diferenças
    const diferenca = CompararObjeto.diferenca(dadosExistentes, dadosParaComparar) ?? {};
    
    // Se há diferença, precisa atualizar
    return Object.keys(diferenca).length > 0;
  }

  private async processarLote(dados: ResponsavelInputDTO[], tipo: 'criar' | 'atualizar'): Promise<void> {
    if (!dados || !dados.length) return;
    
    const lotes = [...dados];
    while (lotes.length) {
      const item = lotes.pop();
      try {
        const outputDTO = ResponsavelDTO.TotvsToAtualiza(item);
        await this.patrimonioRequestService.httpPost(process.env.INTEGRACAO_API_RESPONSAVEL, outputDTO);
        Logger.log(`Responsável ${tipo === 'criar' ? 'criado' : 'atualizado'}: ${item.codigoResponsavel}`, this.path);
      } catch (e) {
        Logger.warn(`Falha ao ${tipo} responsável ${item.codigoResponsavel}: ${e.message}`);
        const descricaoItem = `${item.codigoResponsavel} - ${item.nomeResponsavel}`;
        try { await this.errosService.erroEnviarResponsavel(descricaoItem, item.codigoResponsavel, e.message); } catch {}
      }
    }
  }
}


