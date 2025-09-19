export interface LocalizacaoInputDTO {
  descricaoDoLocal: string;
  codigoLocal: string;
}

export interface LocalizacaoOutputDTO {
  integracaoId: string;
  descricao: string;
}

export class LocalizacaoDTO {
  static TotvsToAtualiza(input: LocalizacaoInputDTO): LocalizacaoOutputDTO {
    return {
      integracaoId: input.codigoLocal,
      descricao: input.descricaoDoLocal,
    };
  }
}


