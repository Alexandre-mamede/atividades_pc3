const STORAGE_KEY = 'pessoasFisicas';

export default class PFDAOLocal {
  listar() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  gerarId() {
    const lista = this.listar();
    const maxId = lista.reduce((acc, item) => {
      const num = Number(item?.id);
      return Number.isFinite(num) && num > acc ? num : acc;
    }, 0);
    return String(maxId + 1);
  }

  toPlain(pf) {
    const end = pf?.getEndereco?.();
    const tit = pf?.getTitulo?.();
    const tels = pf?.getTelefones?.() ?? [];

    return {
      id: pf?.id ?? this.gerarId(),
      tipo: 'PF',
      nome: pf?.getNome?.() ?? '',
      email: pf?.getEmail?.() ?? '',
      cpf: pf?.getCpf?.() ?? '',
      dataNascimento: pf?.getDataNascimento?.() ?? '',
      titulo: tit
        ? {
            numero: tit?.getNumero?.() ?? '',
            zona: tit?.getZona?.() ?? '',
            secao: tit?.getSecao?.() ?? '',
          }
        : null,
      endereco: end
        ? {
            cep: end?.getCep?.() ?? '',
            logradouro: end?.getLogradouro?.() ?? '',
            numero: end?.getNumero?.() ?? '',
            complemento: end?.getComplemento?.() ?? '',
            bairro: end?.getBairro?.() ?? '',
            cidade: end?.getCidade?.() ?? '',
            uf: end?.getUf?.() ?? '',
            regiao: end?.getRegiao?.() ?? '',
          }
        : null,
      telefones: tels.map((t) => ({
        ddd: t?.getDdd?.() ?? '',
        numero: t?.getNumero?.() ?? '',
      })),
    };
  }

  salvar(pf) {
    const lista = this.listar();
    const id = this.gerarId();
    pf.id = id;
    const plain = { ...this.toPlain(pf), id };
    lista.push(plain);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return plain;
  }

  atualizar(id, novoPF) {
    const lista = this.listar();
    const idx = lista.findIndex((item) => String(item?.id) === String(id));
    if (idx === -1) return false;
    novoPF.id = String(id);
    lista[idx] = { ...this.toPlain(novoPF), id: String(id) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return true;
  }

  excluir(id) {
    const lista = this.listar();
    const filtrada = lista.filter((item) => String(item?.id) !== String(id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtrada));
    return filtrada.length !== lista.length;
  }
}
