import { Injectable, Logger } from '@nestjs/common';
import { Localizacao } from '../patrimonio/localizacoes/localizacoes.entity';
import { Patrimonio } from '../patrimonio/patrimonios/patrimonios.entity';
import { PatrimonioRequestService } from '../request/patrimonio-request.service';
import { FluxoErroEnum } from './fluxo-erro.enum';
import { TipoErroEnum } from './tipo-erro.enum';

@Injectable()
export class ErrosService {
    constructor(private readonly patrimonioRequestService: PatrimonioRequestService) { }

    public async erroReceberPatrimonios(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, null, descricaoErro, null, FluxoErroEnum.RECEBER, null);
        await this.sendErro(erro);
    }
    public async erroReceberPatrimonio(aquisicaoMxm: Patrimonio /* TODO PatrimonioTOTVS */ , descricaoErro: String) {
        // let descricaoItem = aquisicaoMxm.CodigoItem + ' - ' + aquisicaoMxm.DescricaoItem;
        // let unidadeId = aquisicaoMxm.unidadeId ?? +process.env.PATRIMONIO_DEFAULT_UNIDADE_ID;
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, "descricaoItem", descricaoErro, "aquisicaoMxm.CodigoItem",
            FluxoErroEnum.RECEBER, 0); // TODO
        await this.sendErro(erro);
    }

    public async erroEnviarPatrimonio(patrimonio: Patrimonio, descricaoErro: String) {
        let descricaoItem = patrimonio.integracao_id + ' - ' + patrimonio.produtoCaracteristica.produto.descricao;
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, descricaoItem, descricaoErro, patrimonio.integracao_id,
            FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    public async erroEnviarPatrimoniosBulkAtualiza(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, null, descricaoErro, null, FluxoErroEnum.RECEBER, null);
        await this.sendErro(erro);
    }

    // Patrimônio (dedicados)
    public async erroReceberPatrimonioItem(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroEnviarPatrimonioItem(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.PATRIMONIO, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    public async erroReceberLocalizacoes(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.LOCALIZACAO, null, descricaoErro, null, FluxoErroEnum.RECEBER, null);
        await this.sendErro(erro);
    }

    public async erroReceberLocalizacao(localizacao: Localizacao, descricaoErro: String) {
        let descricaoItem = localizacao.integracao_id + ' - ' + localizacao.descricao;
        let erro = this.buildErro(TipoErroEnum.LOCALIZACAO, descricaoItem, descricaoErro, localizacao.integracao_id,
            FluxoErroEnum.RECEBER, localizacao.unidade_id);
        await this.sendErro(erro);
    }

    public async erroEnviarLocalizacao(localizacao: Localizacao, descricaoErro: String) {
        let descricaoItem = localizacao.integracao_id + ' - ' + localizacao.descricao;
        let erro = this.buildErro(TipoErroEnum.LOCALIZACAO, descricaoItem, descricaoErro, localizacao.integracao_id,
            FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    public async erroReceberOrganogramas(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.ORGANOGRAMA, null, descricaoErro, null, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroReceberMascaras(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.MASCARA, null, descricaoErro, null, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroReceberTiposNaturezas(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.TIPO_NATUREZA, null, descricaoErro, null, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroReceberFornecedores(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.FORNECEDOR, null, descricaoErro, null, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    // Fornecedor (dedicados)
    public async erroReceberFornecedor(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.FORNECEDOR, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroEnviarFornecedor(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.FORNECEDOR, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    // Máscara (dedicado enviar)
    public async erroEnviarMascara(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.MASCARA, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    // Responsável
    public async erroReceberResponsaveis(descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.RESPONSAVEL, null, descricaoErro, null, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroReceberResponsavel(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.RESPONSAVEL, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.RECEBER);
        await this.sendErro(erro);
    }

    public async erroEnviarResponsavel(descricaoItem: string, integracaoId: string, descricaoErro: String) {
        let erro = this.buildErro(TipoErroEnum.RESPONSAVEL, descricaoItem, descricaoErro, integracaoId, FluxoErroEnum.ENVIAR);
        await this.sendErro(erro);
    }

    private buildErro(tipo: TipoErroEnum, descricaoItem: String, descricaoErro: String, integracaoId?: String,
        fluxo?: FluxoErroEnum, unidadeId?: number) {
        return {
            tipo: TipoErroEnum[tipo],
            fluxo: FluxoErroEnum[fluxo],
            descricaoItem: descricaoItem,
            descricaoErro: descricaoErro,
            integracaoIdItem: integracaoId,
            unidade: unidadeId ? { id: unidadeId } : null
        }
    }

    private async sendErro(erro) {
        try {
            return await this.patrimonioRequestService.httpPost('api/integracao/erro', erro);
        } catch (error) {
            Logger.warn(`---!!!   ERRO AO GERAR REGISTRO DE ERRO   !!!---`);
            Logger.warn(error);
        }
    }
}