export default class Pessoa {
  #nome;
  #email;
  #endereco;
  #telefones = [];

  setNome(nome) {
    if (typeof nome === 'string' && nome.trim().length >= 2) {
      this.#nome = nome.trim();
      return true;
    }
    return false;
  }

  getNome() {
    return this.#nome;
  }

  setEmail(email) {
    if (typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      this.#email = email.trim();
      return true;
    }
    return false;
  }

  getEmail() {
    return this.#email;
  }

  setEndereco(endereco) {
    if (endereco && typeof endereco === 'object') {
      this.#endereco = endereco;
      return true;
    }
    return false;
  }

  getEndereco() {
    return this.#endereco;
  }

  addTelefone(telefone) {
    if (telefone && typeof telefone === 'object') {
      this.#telefones.push(telefone);
      return true;
    }
    return false;
  }

  getTelefones() {
    return [...this.#telefones];
  }

  setTelefones(lista = []) {
    this.#telefones = [];
    if (Array.isArray(lista)) {
      lista.forEach((tel) => this.addTelefone(tel));
    }
  }
}
