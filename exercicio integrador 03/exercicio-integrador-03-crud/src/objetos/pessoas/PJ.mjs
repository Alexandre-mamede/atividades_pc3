import Pessoa from './Pessoa.mjs';

const PORTES_VALIDOS = ['MEI', 'ME', 'EPP', 'Médio', 'Grande'];

export default class PJ extends Pessoa {
  #cnpj;
  #ie;
  #porteEmpresa;

  setCnpj(cnpj) {
    const limpo = typeof cnpj === 'string' ? cnpj.replace(/\D/g, '') : '';
    if (limpo.length === 14) {
      this.#cnpj = limpo;
      return true;
    }
    return false;
  }

  getCnpj() {
    return this.#cnpj;
  }

  setIe(ie) {
    if (ie && typeof ie === 'object') {
      this.#ie = ie;
      return true;
    }
    return false;
  }

  getIe() {
    return this.#ie;
  }

  setPorteEmpresa(porte) {
    if (typeof porte === 'string' && PORTES_VALIDOS.includes(porte.trim())) {
      this.#porteEmpresa = porte.trim();
      return true;
    }
    return false;
  }

  getPorteEmpresa() {
    return this.#porteEmpresa;
  }
}
