export default class Telefone {
  #ddd;
  #numero;

  setDdd(ddd) {
    const limpo = typeof ddd === 'string' ? ddd.replace(/\D/g, '') : '';
    if (/^\d{2}$/.test(limpo)) {
      this.#ddd = limpo;
      return true;
    }
    return false;
  }

  getDdd() {
    return this.#ddd;
  }

  setNumero(numero) {
    const limpo = typeof numero === 'string' ? numero.replace(/\D/g, '') : '';
    if (/^\d{8,9}$/.test(limpo)) {
      this.#numero = limpo;
      return true;
    }
    return false;
  }

  getNumero() {
    return this.#numero;
  }
}
