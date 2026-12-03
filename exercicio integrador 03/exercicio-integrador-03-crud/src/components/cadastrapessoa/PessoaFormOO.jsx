import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Radio, Button, Card, Row, Col, Space, message } from 'antd';
import dayjs from 'dayjs';

import PF from '../../objetos/pessoas/PF.mjs';
import PJ from '../../objetos/pessoas/PJ.mjs';
import Endereco from '../../objetos/pessoas/Endereco.mjs';
import Telefone from '../../objetos/pessoas/Telefone.mjs';
import Titulo from '../../objetos/pessoas/Titulo.mjs';
import IE from '../../objetos/pessoas/IE.mjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

import EnderecoFormEX from './EnderecoFormEX';
import TelefoneListOO from './TelefoneListOO';
import PFForm from './PFForm';
import PJForm from './PJForm';

const pfDao = new PFDAOLocal();
const pjDao = new PJDAOLocal();

export default function PessoaFormOO() {
  const { tipo, id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const isEditMode = Boolean(tipo && id);
  const [tipoPessoa, setTipoPessoa] = useState(tipo === 'PJ' ? 'PJ' : 'PF');

  useEffect(() => {
    if (isEditMode) {
      const tipoUpper = tipo.toUpperCase();
      setTipoPessoa(tipoUpper);
      const dao = tipoUpper === 'PJ' ? pjDao : pfDao;
      const registro = dao.listar().find((item) => String(item?.id) === String(id));

      if (!registro) {
        message.error('Registro não encontrado para edição.');
        navigate('/listar');
        return;
      }

      form.setFieldsValue({
        tipo: tipoUpper,
        nome: registro.nome ?? '',
        email: registro.email ?? '',
        cpf: registro.cpf ?? '',
        cnpj: registro.cnpj ?? '',
        porteEmpresa: registro.porteEmpresa ?? undefined,
        dataNascimento: registro.dataNascimento ? dayjs(registro.dataNascimento) : null,
        titulo: registro.titulo
          ? {
              numero: registro.titulo.numero ?? '',
              zona: registro.titulo.zona ?? '',
              secao: registro.titulo.secao ?? '',
            }
          : { numero: '', zona: '', secao: '' },
        ie: registro.ie
          ? {
              numero: registro.ie.numero ?? '',
              estado: registro.ie.estado ?? '',
              dataRegistro: registro.ie.dataRegistro ? dayjs(registro.ie.dataRegistro) : null,
            }
          : { numero: '', estado: '', dataRegistro: null },
        endereco: registro.endereco ?? {
          cep: '',
          logradouro: '',
          numero: '',
          complemento: '',
          bairro: '',
          cidade: '',
          uf: '',
          regiao: '',
        },
        telefones:
          Array.isArray(registro.telefones) && registro.telefones.length > 0
            ? registro.telefones
            : [{ ddd: '', numero: '' }],
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        tipo: 'PF',
        telefones: [{ ddd: '', numero: '' }],
      });
      setTipoPessoa('PF');
    }
  }, [tipo, id, isEditMode, form, navigate]);

  const onFinish = (values) => {
    const tipoSelecionado = isEditMode ? tipo.toUpperCase() : values.tipo || tipoPessoa;

    const endereco = new Endereco();
    endereco.setCep(values.endereco?.cep);
    endereco.setLogradouro(values.endereco?.logradouro);
    endereco.setNumero(values.endereco?.numero);
    endereco.setComplemento(values.endereco?.complemento);
    endereco.setBairro(values.endereco?.bairro);
    endereco.setCidade(values.endereco?.cidade);
    endereco.setUf(values.endereco?.uf);
    endereco.setRegiao(values.endereco?.regiao);

    const telefonesObj = (values.telefones || []).map((t) => {
      const tel = new Telefone();
      tel.setDdd(t?.ddd);
      tel.setNumero(t?.numero);
      return tel;
    });

    if (tipoSelecionado === 'PF') {
      const pf = new PF();
      if (!pf.setNome(values.nome) || !pf.setEmail(values.email) || !pf.setCpf(values.cpf)) {
        message.error('Verifique os dados obrigatórios de Nome, E-mail e CPF.');
        return;
      }

      const dataNascStr = values.dataNascimento ? values.dataNascimento.format('YYYY-MM-DD') : '';
      if (dataNascStr && !pf.setDataNascimento(dataNascStr)) {
        message.error('Data de nascimento inválida.');
        return;
      }

      const titulo = new Titulo();
      titulo.setNumero(values.titulo?.numero);
      titulo.setZona(values.titulo?.zona);
      titulo.setSecao(values.titulo?.secao);
      pf.setTitulo(titulo);

      pf.setEndereco(endereco);
      pf.setTelefones(telefonesObj);

      if (isEditMode) {
        pfDao.atualizar(id, pf);
        message.success('Pessoa Física atualizada com sucesso!');
      } else {
        pfDao.salvar(pf);
        message.success('Pessoa Física cadastrada com sucesso!');
      }
    } else {
      const pj = new PJ();
      if (!pj.setNome(values.nome) || !pj.setEmail(values.email) || !pj.setCnpj(values.cnpj)) {
        message.error('Verifique os dados obrigatórios de Nome, E-mail e CNPJ.');
        return;
      }

      if (values.porteEmpresa && !pj.setPorteEmpresa(values.porteEmpresa)) {
        message.error('Porte da empresa inválido.');
        return;
      }

      const ie = new IE();
      ie.setNumero(values.ie?.numero);
      ie.setEstado(values.ie?.estado);
      if (values.ie?.dataRegistro) {
        ie.setDataRegistro(values.ie.dataRegistro.format('YYYY-MM-DD'));
      }
      pj.setIe(ie);

      pj.setEndereco(endereco);
      pj.setTelefones(telefonesObj);

      if (isEditMode) {
        pjDao.atualizar(id, pj);
        message.success('Pessoa Jurídica atualizada com sucesso!');
      } else {
        pjDao.salvar(pj);
        message.success('Pessoa Jurídica cadastrada com sucesso!');
      }
    }

    navigate('/listar');
  };

  return (
    <Card title={isEditMode ? `Editar ${tipoPessoa} #${id}` : 'Cadastrar Pessoa'}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ tipo: 'PF', telefones: [{ ddd: '', numero: '' }] }}
      >
        {!isEditMode && (
          <Form.Item label="Tipo de Pessoa" name="tipo">
            <Radio.Group
              onChange={(e) => setTipoPessoa(e.target.value)}
              optionType="button"
              buttonStyle="solid"
            >
              <Radio.Button value="PF">Pessoa Física (PF)</Radio.Button>
              <Radio.Button value="PJ">Pessoa Jurídica (PJ)</Radio.Button>
            </Radio.Group>
          </Form.Item>
        )}

        <Card size="small" title="Dados Gerais" style={{ marginBottom: 16 }}>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item
                label={tipoPessoa === 'PJ' ? 'Razão Social / Nome Empresarial' : 'Nome Completo'}
                name="nome"
                rules={[{ required: true, message: 'Informe o nome' }]}
              >
                <Input placeholder="Digite o nome" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="E-mail"
                name="email"
                rules={[
                  { required: true, message: 'Informe o e-mail' },
                  { type: 'email', message: 'E-mail inválido' },
                ]}
              >
                <Input placeholder="email@exemplo.com" />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {tipoPessoa === 'PF' ? <PFForm /> : <PJForm />}

        <Card size="small" title="Endereço" style={{ marginBottom: 16 }}>
          <EnderecoFormEX form={form} />
        </Card>

        <TelefoneListOO />

        <Space>
          <Button type="primary" htmlType="submit">
            {isEditMode ? 'Salvar Alterações' : 'Cadastrar'}
          </Button>
          <Button onClick={() => navigate('/listar')}>Cancelar</Button>
        </Space>
      </Form>
    </Card>
  );
}
