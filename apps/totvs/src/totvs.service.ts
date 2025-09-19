import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ConfigsService } from './configs/configs.service';
import { PatrimonioRequestService } from './request/patrimonio-request.service';
import { TotvsResponsaveisService } from './responsaveis/responsaveis.service';
import { TotvsLocalizacoesService } from './localizacoes/localizacoes.service';
import { TotvsFornecedoresService } from './fornecedores/fornecedores.service';
import { TotvsMascarasService } from './mascaras/mascaras.service';
import { TotvsPatrimoniosService } from './patrimonios/patrimonios.service';
import { RegistroIntegracaoTotvs } from './dtos/registro-integracao-totvs.dto';
import { ResponsavelInputDTO } from './responsaveis/dtos/responsavel.input.dto';
import { TotvsRequestService } from './request/request.service';

@Injectable()
export class TotvsService {
  private readonly logger = new Logger(TotvsService.name);
  private isRunning = false;

  constructor(
    private readonly totvsResponsaveisService: TotvsResponsaveisService,
    private readonly totvsLocalizacoesService: TotvsLocalizacoesService,
    private readonly totvsFornecedoresService: TotvsFornecedoresService,
    private readonly totvsMascarasService: TotvsMascarasService,
    private readonly totvsPatrimoniosService: TotvsPatrimoniosService,
    private readonly configsService: ConfigsService,
    private readonly patrimonioRequestService: PatrimonioRequestService,
    private readonly totvsRequestService: TotvsRequestService,
  ) {}

  @Cron(process.env.TOTVS_INTERVAL_CRON_EXPRESSION, { name: 'INTEGRACAO_TOTVS' })
  async iniciarIntegracao() {
    if (process.env.INTEGRADOR_TOTVS_IS_DISABLED == 'true') {
      this.logger.warn(
        'Integração não iniciada, variável de ambiente [INTEGRADOR_TOTVS_IS_DISABLED] habilitada',
      );
      return;
    }

    if (this.isRunning) {
      return;
    }

    this.logger.log('Executando integração...');
    this.isRunning = true;

    let configs = this.configsService.get();

    try {
      const dados: RegistroIntegracaoTotvs[] = await this.recuperarDados();

      // Mapear arrays de DTOs por domínio
      const responsaveis: ResponsavelInputDTO[] = this.totvsResponsaveisService.mapear(dados ?? []);

      // Localizações
      const localizacoes = this.totvsLocalizacoesService.mapear(dados ?? []);

      // Fornecedores
      const fornecedores = this.totvsFornecedoresService.mapear(dados ?? []);

      // Máscara
      const mascaras = this.totvsMascarasService.mapear(dados ?? []);

      // Patrimônios (apenas atualização se existir, criação exige mais dados)
      const patrimonios = this.totvsPatrimoniosService.mapear(dados ?? []);

      if (responsaveis.length) {
        await this.totvsResponsaveisService.integrar(responsaveis);
      }

      // Fan-out: Localizações
      if (localizacoes.length) {
        await this.totvsLocalizacoesService.integrar(localizacoes);
      }

      // Fan-out: Fornecedores
      if (fornecedores.length) {
        await this.totvsFornecedoresService.integrar(fornecedores);
      }

      // Fan-out: Máscaras
      if (mascaras.length) {
        await this.totvsMascarasService.integrar(mascaras);
      }

      // Fan-out: Patrimônios
      if (patrimonios.length) {
        await this.totvsPatrimoniosService.integrar(patrimonios);
      }
    } catch (e) {
      this.logger.warn(e);
    } finally {
      await this.registroFinalIntegracao();
      this.logger.log('Integração finalizada.');
      this.isRunning = false;
    }
  }

  private async registroFinalIntegracao() {
    try {
      return await this.patrimonioRequestService.httpPost(
        'api/integracao/finalizacao',
        {},
      );
    } catch (e) {
      this.logger.error(
        '---!!!   ERRO AO REGISTRAR FIM DE INTEGRAÇÃO   !!!---',
      );
      this.logger.error(e);
    }
  }

  private async recuperarDados(): Promise<RegistroIntegracaoTotvs[]> {
    const horaInicial = process.env.CARGA_INICIAL_TOTVS == 'true'? new Date(1900,0,1) : new Date();
    const horaFinal = new Date();
    return await this.totvsRequestService.httpGet(process.env.URL_INTEGRACAO_TOTVS, horaInicial, horaFinal);
  }
}
