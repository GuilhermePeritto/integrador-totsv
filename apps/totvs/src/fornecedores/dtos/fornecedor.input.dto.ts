export interface FornecedorInputDTO {
  fornecedor: string;
  codigoFornecedor: string;
  cnpjFornecedor: string;
}

export interface FornecedorOutputDTO {
  integracaoId: string;
  nome: string;
  cnpj: string | null;
  cpf: string | null;
}

export class FornecedorDTO {
  static TotvsToAtualiza(input: FornecedorInputDTO): FornecedorOutputDTO {
    const documento = this.formatarDocumento(input.cnpjFornecedor);
    const cnpj = this.isCNPJ(documento) ? documento : null;
    const cpf = !cnpj && this.isCPF(documento) ? documento : null;

    return {
      integracaoId: input.codigoFornecedor,
      nome: input.fornecedor,
      cnpj: cnpj,
      cpf: cpf,
    };
  }

  private static formatarDocumento(texto: string): string {
    if (!texto) return '';
    return texto.replace(/\D/g, '');
  }

  private static isCPF(doc: string): boolean {
    if (!doc || doc.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(doc)) return false;
    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(doc.charAt(i)) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(doc.charAt(9))) return false;
    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(doc.charAt(i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    return resto === parseInt(doc.charAt(10));
  }

  private static isCNPJ(doc: string): boolean {
    if (!doc || doc.length !== 14) return false;
    if (/^(\d)\1{13}$/.test(doc)) return false;
    const calcularDV = (base: number): number => {
      let soma = 0;
      let peso = base === 12 ? 5 : 6;
      for (let i = 0; i < base; i++) {
        soma += parseInt(doc.charAt(i)) * peso--;
        if (peso < 2) peso = 9;
      }
      const resto = soma % 11;
      return resto < 2 ? 0 : 11 - resto;
    };
    const dv1 = calcularDV(12);
    const dv2 = calcularDV(13);
    return dv1 === parseInt(doc.charAt(12)) && dv2 === parseInt(doc.charAt(13));
  }
}


