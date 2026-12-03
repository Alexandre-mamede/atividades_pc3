export default class Endereco {
  #cep;
  #logradouro;
  #numero;
  #complemento;
  #bairro;
  #cidade;
  #uf;
  #regiao;

  setCep(cep) {
    const limpo = typeof cep === 'string' ? cep.replace(/\D/g, '') : '';
    if (limpo.length === 8) {
      this.#cep = limpo;
      return true;
    }
    return false;
  }
  getCep() { return this.#cep; }

  setLogradouro(v) {
    if (typeof v === 'string' && v.trim()) { this.#logradouro = v.trim(); return true; }
    return false;
  }
  getLogradouro() { return this.#logradouro; }

  setNumero(v) {
    if (v !== undefined && v !== null && String(v).trim()) { this.#numero = String(v).trim(); return true; }
    return false;
  }
  getNumero() { return this.#numero; }

  setComplemento(v) {
    this.#complemento = typeof v === 'string' ? v.trim() : '';
    return true;
  }
  getComplemento() { return this.#complemento; }

  setBairro(v) {
    if (typeof v === 'string' && v.trim()) { this.#bairro = v.trim(); return true; }
    return false;
  }
  getBairro() { return this.#bairro; }

  setCidade(v) {
    if (typeof v === 'string' && v.trim()) { this.#cidade = v.trim(); return true; }
    return false;
  }
  getCidade() { return this.#cidade; }

  setUf(v) {
    if (typeof v === 'string' && /^[A-Za-z]{2}$/.test(v.trim())) {
      this.#uf = v.trim().toUpperCase();
      return true;
    }
    return false;
  }
  getUf() { return this.#uf; }

  setRegiao(v) {
    if (typeof v === 'string' && v.trim()) { this.#regiao = v.trim(); return true; }
    return false;
  }
  getRegiao() { return this.#regiao; }
}
