import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export abstract class TotvsBaseIntegracaoService {
  /**
   * Path ou rota do recurso na API MXM
   */
  protected abstract readonly path: string;

  /**
   * Esta propriedade define se a integração está em execução.
   *
   * É de extrema importancia sua utilização para não executar
   * duas integrações do mesmo recurso ao mesmo tempo
   */
  private isRunning = false;

  async integrar(): Promise<void>;
  async integrar(dados: any[]): Promise<void>;
  async integrar(dados?: any[]): Promise<void> {
    if (this.isRunning) {
      Logger.warn('já está em execução', this.path);
      return;
    }

    this.iniciarExecucao();
    try {
      if (Array.isArray(dados) && typeof (this as any).processar === 'function') {
        await (this as any).processar(dados);
      } else {
        await this.consultar();
      }
    } finally {
      this.concluirExecucao();
    }
  }

  protected abstract consultar(): Promise<void>;
  // Opcional: serviços que desejam suportar integrar(dados[]) implementam este método
  protected processar?(dados: any[]): Promise<void>;

  private iniciarExecucao() {
    this.isRunning = true;
    Logger.log('iniciado', this.path);
  }

  private concluirExecucao() {
    this.isRunning = false;
    Logger.log('concluído', this.path);
  }
}
