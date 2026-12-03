import dayjs from 'dayjs';
import Pessoa from './Pessoa.mjs';

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #dataNascimento;

  setCpf(cpf) {
    const limpo = typeof cpf === 'string' ? cpf.replace(/\D/g, '') : '';
    if (limpo.length === 11) {
      this.#cpf = limpo;
      return true;
    }
    return false;
  }

  getCpf() {
    return this.#cpf;
  }

  setTitulo(titulo) {
    if (titulo && typeof titulo === 'object') {
      this.#titulo = titulo;
      return true;
    }
    return false;
  }

  getTitulo() {
    return this.#titulo;
  }

  setDataNascimento(dataIso) {
    if (typeof dataIso === 'string' && dataIso.trim()) {
      const parsed = dayjs(dataIso.trim(), 'YYYY-MM-DD', true);
      if (parsed.isValid()) {
        this.#dataNascimento = parsed.format('YYYY-MM-DD');
        return true;
      }
    }
    return false;
  }

  getDataNascimento() {
    return this.#dataNascimento;
  }
}
