export default class Titulo {
  #numero;
  #zona;
  #secao;

  setNumero(numero) {
    const limpo = typeof numero === 'string' ? numero.replace(/\D/g, '') : '';
    if (limpo.length === 12) {
      this.#numero = limpo;
      return true;
    }
    return false;
  }
  getNumero() { return this.#numero; }

  setZona(zona) {
    const limpo = typeof zona === 'string' ? zona.trim() : '';
    if (/^\d{1,4}$/.test(limpo)) {
      this.#zona = limpo;
      return true;
    }
    return false;
  }
  getZona() { return this.#zona; }

  setSecao(secao) {
    const limpo = typeof secao === 'string' ? secao.trim() : '';
    if (/^\d{1,4}$/.test(limpo)) {
      this.#secao = limpo;
      return true;
    }
    return false;
  }
  getSecao() { return this.#secao; }
}
