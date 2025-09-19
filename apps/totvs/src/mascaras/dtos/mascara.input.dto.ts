export interface MascaraInputDTO {
  codigoDoGrupo: string;
  descricaoDoGrupo: string;
  idDoGrupo: string;
}

export interface MascaraOutputDTO {
  integracaoId: string;
  mascaraContabil: string;
  descricao: string;
}

export class MascaraDTO {
  static TotvsToAtualiza(input: MascaraInputDTO): MascaraOutputDTO {
    return {
      integracaoId: input.idDoGrupo,
      mascaraContabil: input.codigoDoGrupo,
      descricao: input.descricaoDoGrupo,
    };
  }
}


