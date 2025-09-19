export interface ResponsavelInputDTO {
  nomeResponsavel: string;
  numeroDoDocumento: string;
  codigoResponsavel: string;
}

export interface ResponsavelOutputDTO {
  integracaoId: string;
  nome: string;
  cpf: string;
}

export class ResponsavelDTO {
  static TotvsToAtualiza(input: ResponsavelInputDTO): ResponsavelOutputDTO {
    return {
      integracaoId: input.codigoResponsavel,
      nome: input.nomeResponsavel,
      cpf: input.numeroDoDocumento,
    };
  }
}


