import { Injectable, Logger } from '@nestjs/common';
import { TotvsBaseIntegracaoService } from '../totvs-base-integracao.service';
import { TotvsRequestService } from '../request/request.service';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { RegistroIntegracaoTotvs } from '../dtos/registro-integracao-totvs.dto';
import { FornecedorInputDTO, FornecedorOutputDTO, FornecedorDTO } from './dtos/fornecedor.input.dto';
import { FornecedorService } from '../patrimonio/fornecedor/fornecedor.service';
import { Fornecedor } from '../patrimonio/fornecedor/fornecedor.entity';
import { CompararObjeto } from '../../comparar-objetos';
import { ErrosService } from '../erros/erros.service';

@Injectable()
export class TotvsFornecedoresService extends TotvsBaseIntegracaoService {
  protected readonly path = 'Fornecedor/IntegrarFornecedor';

  constructor(
    private readonly totvsRequest: TotvsRequestService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly fornecedorService: FornecedorService,
    private readonly errosService: ErrosService,
  ) {
    super();
  }

  public mapear(registros: RegistroIntegracaoTotvs[]): FornecedorInputDTO[] {
    const map = new Map<string, FornecedorInputDTO>();
    for (const r of registros ?? []) {
      if (r.codigoFornecedor) {
        map.set(r.codigoFornecedor, {
          fornecedor: r.fornecedor ?? '',
          codigoFornecedor: r.codigoFornecedor,
          cnpjFornecedor: r.cnpjFornecedor ?? '',
        });
      }
    }
    return Array.from(map.values());
  }

  protected async consultar(): Promise<void> {
    // fluxo legacy opcional no futuro
  }

  protected async processar(dados: FornecedorInputDTO[]): Promise<void> {
    if (!dados || !dados.length) return;
    
    const { paraCriar, paraAtualizar } = await this.verificarNecessidadeAtualizacao(dados);
    
    Logger.log(`Fornecedores - Total: ${dados.length}, Criar: ${paraCriar.length}, Atualizar: ${paraAtualizar.length}`, this.path);
    
    // Processar itens para criar
    await this.processarLote(paraCriar, 'criar');
    
    // Processar itens para atualizar
    await this.processarLote(paraAtualizar, 'atualizar');
  }

  private async verificarNecessidadeAtualizacao(dados: FornecedorInputDTO[]): Promise<{
    paraCriar: FornecedorInputDTO[];
    paraAtualizar: FornecedorInputDTO[];
  }> {
    const paraCriar: FornecedorInputDTO[] = [];
    const paraAtualizar: FornecedorInputDTO[] = [];

    // Extrair integracaoIds dos dados
    const integracaoIds = dados.map(item => item.codigoFornecedor).filter(id => id);

    // Buscar fornecedores existentes na API usando POST com integracaoIds
    const fornecedoresExistentes = await this.buscarFornecedoresExistentes(integracaoIds);

    for (const item of dados) {
      const fornecedorExistente = fornecedoresExistentes.find(
        f => f.integracaoId === item.codigoFornecedor
      );

      if (!fornecedorExistente) {
        // Fornecedor não existe, precisa criar
        paraCriar.push(item);
      } else {
        // Verificar se precisa atualizar
        const precisaAtualizar = this.verificarSePrecisaAtualizar(item, fornecedorExistente);
        if (precisaAtualizar) {
          paraAtualizar.push(item);
        }
      }
    }

    return { paraCriar, paraAtualizar };
  }

  private async buscarFornecedoresExistentes(integracaoIds: string[]): Promise<any[]> {
    try {
      const response: any = await this.patrimonioRequestService.buscarRegistrosExistentes(process.env.INTEGRACAO_API_FORNECEDOR, integracaoIds);
      return response?.content?.resultList || [];
    } catch (e) {
      Logger.warn('Erro ao buscar fornecedores existentes na API', this.path);
      try { await this.errosService.erroReceberFornecedores(e?.message ?? 'Erro ao buscar fornecedores existentes'); } catch {}
      return [];
    }
  }

  private verificarSePrecisaAtualizar(input: FornecedorInputDTO, existente: any): boolean {
    // Converter input para formato da API para comparação
    const dadosParaComparar = {
      nome: input.fornecedor,
      cnpj: (input.cnpjFornecedor ?? '').replace(/\D/g, ''),
    };

    const dadosExistentes = {
      nome: existente.nome,
      cnpj: (existente.cnpj ?? '').replace(/\D/g, ''),
    };

    // Usar CompararObjeto para verificar diferenças
    const diferenca = CompararObjeto.diferenca(dadosExistentes, dadosParaComparar) ?? {};
    
    // Se há diferença, precisa atualizar
    return Object.keys(diferenca).length > 0;
  }

  private async processarLote(dados: FornecedorInputDTO[], tipo: 'criar' | 'atualizar'): Promise<void> {
    if (!dados || !dados.length) return;
    
    const lotes = [...dados];
    while (lotes.length) {
      const item = lotes.pop();
      try {
        const outputDTO = FornecedorDTO.TotvsToAtualiza(item);
        await this.patrimonioRequestService.httpPost(process.env.INTEGRACAO_API_FORNECEDOR, outputDTO);
        Logger.log(`Fornecedor ${tipo === 'criar' ? 'criado' : 'atualizado'}: ${item.codigoFornecedor}`, this.path);
      } catch (e) {
        Logger.warn(`Falha ao ${tipo} fornecedor ${item.codigoFornecedor}: ${e.message}`);
        const descricaoItem = `${item.codigoFornecedor} - ${item.fornecedor}`;
        try { await this.errosService.erroEnviarFornecedor(descricaoItem, item.codigoFornecedor, e.message); } catch {}
      }
    }
  }
}


