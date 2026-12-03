const STORAGE_KEY = 'pessoasJuridicas';

export default class PJDAOLocal {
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

  toPlain(pj) {
    const end = pj?.getEndereco?.();
    const ie = pj?.getIe?.();
    const tels = pj?.getTelefones?.() ?? [];

    return {
      id: pj?.id ?? this.gerarId(),
      tipo: 'PJ',
      nome: pj?.getNome?.() ?? '',
      email: pj?.getEmail?.() ?? '',
      cnpj: pj?.getCnpj?.() ?? '',
      porteEmpresa: pj?.getPorteEmpresa?.() ?? '',
      ie: ie
        ? {
            numero: ie?.getNumero?.() ?? '',
            estado: ie?.getEstado?.() ?? '',
            dataRegistro: ie?.getDataRegistro?.() ?? '',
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

  salvar(pj) {
    const lista = this.listar();
    const id = this.gerarId();
    pj.id = id;
    const plain = { ...this.toPlain(pj), id };
    lista.push(plain);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    return plain;
  }

  atualizar(id, novoPJ) {
    const lista = this.listar();
    const idx = lista.findIndex((item) => String(item?.id) === String(id));
    if (idx === -1) return false;
    novoPJ.id = String(id);
    lista[idx] = { ...this.toPlain(novoPJ), id: String(id) };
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
