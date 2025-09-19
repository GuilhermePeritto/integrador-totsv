export interface RegistroIntegracaoTotvs {
  codigoDoPatrimonio: string;
  patrimonio: string;
  descricao: string;
  dataDeAquisicao: string; // ISO string (LocalDate na origem)
  tipo: string;
  ativo: string;
  unidade: string;
  quantidade: number;
  codigoLocal: string | null;
  descricaoDoLocal: string | null;
  codigoFornecedor: string | null;
  fornecedor: string | null;
  cnpjFornecedor: string | null;
  codigoResponsavel: string | null;
  nomeResponsavel: string | null;
  numeroDoDocumento: string | null;
  agregado: string | null;
  valorDeAquisicao: number | null;
  valorBaseDeDepreciacao: number | null;
  depreciacaoAcumuladaInicial: number | null;
  coligadaDoFornecedor: number | null;
  codigoFilial: string | null;
  codigoCentroDeCusto: string | null;
  codigoDepartamento: string | null;
  idDoGrupo: string | null;
  codigoDoGrupo: string | null;
  descricaoDoGrupo: string | null;
  depreciacaoAcumuladaCorrigida: number | null;
  saldoResidual: number | null;
}


