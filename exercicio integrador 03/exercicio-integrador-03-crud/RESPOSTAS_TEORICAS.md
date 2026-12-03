# Questões Teóricas – Exercício Integrador 03

## 1. Responsabilidade das quatro camadas da arquitetura
* **Apresentação (`components/` e `layout/`):** Renderiza a interface com React e Ant Design, captura eventos do usuário, valida campos de formulário e exibe dados ou feedbacks.
* **Navegação (`App.jsx` e `routes/AppRoutes.jsx`):** Gerencia o roteamento SPA com React Router DOM, associando URLs estáticas, aninhadas e dinâmicas às views correspondentes.
* **Domínio (`objetos/pessoas/`):** Encapsula o estado em campos privados (`#`), impõe regras de validação nos métodos `set` e modela herança (`PF` e `PJ` estendem `Pessoa`) e composição/agregação (`Endereco`, `Telefone`, `Titulo`, `IE`).
* **Persistência (`objetos/dao/`):** Isola o acesso ao `localStorage`, convertendo instâncias em objetos simples serializáveis (`toPlain`) e executando operações de leitura, geração de ID, inserção, atualização e remoção.

## 2. Necessidade do `toPlain()` e efeito do `JSON.parse()` nos métodos das classes
* Como as classes usam campos privados (`#cpf`, `#dataNascimento`, `#porteEmpresa`) e métodos no protótipo/instância, `JSON.stringify()` não serializa campos privados de forma direta e não preserva a classe. O `toPlain()` extrai explicitamente os valores via getters para um objeto literal simples.
* Ao recuperar com `JSON.parse()`, o resultado é apenas um objeto JavaScript puro (`Object`), sem o protótipo de `PF`, `PJ` ou `Pessoa` — portanto, métodos como `getCpf()` ou `setPorteEmpresa()` não existem diretamente no objeto parseado sem reidratação ou leitura direta das propriedades planas.

## 3. Como `PessoaFormOO.jsx` identifica cadastro vs. edição
* Utiliza `useParams()` para ler `tipo` e `id`. Quando ambos estão presentes (`Boolean(tipo && id)`), o componente entra em modo de edição, busca o registro no DAO correspondente e preenche os campos via `form.setFieldsValue()`; caso contrário, opera em modo de cadastro.

## 4. Diferença prática entre `filter()` e `find()`
* `filter()` percorre o array e retorna um **novo array** com todos os elementos que satisfazem a condição (ideal em `ListaPessoas.jsx` para aplicar busca textual por nome, podendo retornar zero, um ou vários registros).
* `find()` retorna **apenas o primeiro elemento** que satisfaz a condição (ou `undefined` se nenhum corresponder), sendo adequado em `VisualizaPessoa.jsx` para localizar o registro único correspondente ao `id` da rota.

## 5. Caminho completo de um novo atributo
* O usuário digita/seleciona o valor no subformulário (`PJForm.jsx` ou `PFForm.jsx`) dentro de `PessoaFormOO.jsx`.
* No `onFinish(values)`, `PessoaFormOO.jsx` instancia `PJ` ou `PF`, converte datas com `dayjs` quando aplicável e chama `setPorteEmpresa(...)` ou `setDataNascimento(...)` (validando e encapsulando o valor).
* O objeto é passado ao DAO (`PJDAOLocal` ou `PFDAOLocal`), onde `toPlain()` lê o getter (`getPorteEmpresa()` ou `getDataNascimento()`) e grava o JSON no `localStorage`.
* Na edição, `PessoaFormOO.jsx` lê o registro do DAO e usa `form.setFieldsValue()` para repopular o campo.
* Na consulta, `VisualizaPessoa.jsx` recupera o registro via `find()` e exibe o atributo dentro do `Descriptions`.

## 6. Papel do `<Outlet/>` no `MainLayout.jsx`
* Atua como ponto de inserção das rotas filhas definidas em `AppRoutes.jsx`. Assim, `MainLayout` mantém elementos persistentes (cabeçalho fixo, menu/Drawer e rodapé) enquanto troca apenas o componente da rota ativa no `<Content>`.
