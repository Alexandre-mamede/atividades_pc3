export default class IE {
  #numero;
  #estado;
  #dataRegistro;

  setNumero(numero) {
    const limpo = typeof numero === 'string' ? numero.replace(/\D/g, '') : '';
    if (limpo.length >= 6) {
      this.#numero = limpo;
      return true;
    }
    return false;
  }
  getNumero() { return this.#numero; }

  setEstado(estado) {
    if (typeof estado === 'string' && /^[A-Za-z]{2}$/.test(estado.trim())) {
      this.#estado = estado.trim().toUpperCase();
      return true;
    }
    return false;
  }
  getEstado() { return this.#estado; }

  setDataRegistro(data) {
    if (typeof data === 'string' && data.trim()) {
      this.#dataRegistro = data.trim();
      return true;
    }
    return false;
  }
  getDataRegistro() { return this.#dataRegistro; }
}
