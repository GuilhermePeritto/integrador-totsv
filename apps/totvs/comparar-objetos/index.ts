export class CompararObjeto {
  /**
   * Esta função retorna um novo objeto parcial
   * contendo os valores do OBJETO B que estão diferentes do OBJETO A
   *
   * Os objetos A e B devem ter a mesma estrutura
   */
  static diferenca<T>(objetoA: T, objetoB: Partial<T>): Partial<T> {
    let diff: Partial<T>;

    Object.entries(objetoB).forEach((item) => {
      const prop = item[0] as keyof T;
      const currentValue = objetoA[prop];
      const newValue = item[1];

      if (currentValue && typeof currentValue == 'object') {
        return;
      } else if (currentValue != newValue) {
        if (
          newValue == undefined ||
          (typeof newValue == 'string' && !newValue)
        ) {
          return;
        }

        diff = {
          ...diff,
          [prop]: newValue,
        };
      }
    });

    return diff;
  }
}
