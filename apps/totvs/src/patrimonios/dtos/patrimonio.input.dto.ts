export interface PatrimonioInputDTO {
  patrimonio: string;
  dataDeAquisicao: string; // ISO string (LocalDate na origem)
  codigoFornecedor: string;
  codigoDoPatrimonio: string;
  codigoLocal: string;
  codigoDoGrupo: string;
  descricaoDoGrupo: string;
  descricao: string;
  valorDeAquisicao: string; // bigdecimal como string
  depreciacaoAcumuladaInicial: string; // bigdecimal
  valorBaseDeDepreciacao: string; // bigdecimal
  saldoResidual: string; // bigdecimal
}

export interface PatrimonioOutputDTO {
  integracaoId: string;
  valorAquisicao: number | null;
  valorDepreciavel: number | null;
  valorLiquidoContabil: number | null;
  valorResidual: number | null;
  valorDepreciado: number | null;
  saldoDepreciar: number | null;
  dataAquisicao: string | null;
  dataInicioDepreciacao: string | null;
  observacao: string | null;
  fornecedor: {
    integracaoId: string | null;
  };
  localizacaoInicial: {
    integracaoId: string | null;
  };
  tipoAquisicao: {
    integracaoId: string | null;
    descricao: string | null;
  };
  produtoCaracteristica: {
    produto: {
      descricao: string | null;
    };
  };
}

export class PatrimonioDTO {
  static TotvsToAtualiza(input: PatrimonioInputDTO): PatrimonioOutputDTO {
    return {
      integracaoId: input.codigoDoPatrimonio,
      valorAquisicao: parseFloat(input.valorDeAquisicao) || 0,
      valorDepreciavel: parseFloat(input.valorBaseDeDepreciacao) || 0,
      valorLiquidoContabil: parseFloat(input.valorBaseDeDepreciacao) || 0,
      valorResidual: parseFloat(input.saldoResidual) || 0,
      valorDepreciado: parseFloat(input.depreciacaoAcumuladaInicial) || 0,
      saldoDepreciar: parseFloat(input.valorBaseDeDepreciacao) || 0,
      dataAquisicao: input.dataDeAquisicao,
      dataInicioDepreciacao: input.dataDeAquisicao,
      observacao: input.descricao,
      fornecedor: {
        integracaoId: input.codigoFornecedor || null,
      },
      localizacaoInicial: {
        integracaoId: input.codigoLocal || null,
      },
      tipoAquisicao: {
        integracaoId: "Compras",
        descricao: "Compras"
    },
      produtoCaracteristica: {
        produto: {
          descricao: input.descricao,
        },
      },
    };
  }
}


