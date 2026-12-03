import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Table, Radio, Input, Button, Space, Popconfirm, Card, message } from 'antd';
import { EyeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

const pfDao = new PFDAOLocal();
const pjDao = new PJDAOLocal();

export default function ListaPessoas() {
  const [tipo, setTipo] = useState('PF');
  const [filtroNome, setFiltroNome] = useState('');
  const [registros, setRegistros] = useState([]);

  const carregarDados = (tipoAtual = tipo) => {
    const dao = tipoAtual === 'PJ' ? pjDao : pfDao;
    setRegistros(dao.listar());
  };

  useEffect(() => {
    carregarDados(tipo);
  }, [tipo]);

  const dadosFiltrados = useMemo(() => {
    const termo = filtroNome.trim().toLowerCase();
    if (!termo) return registros;
    return registros.filter((item) => (item?.nome ?? '').toLowerCase().includes(termo));
  }, [registros, filtroNome]);

  const handleExcluir = (id) => {
    const dao = tipo === 'PJ' ? pjDao : pfDao;
    const removida = dao.excluir(id);
    if (removida) {
      message.success('Registro excluído com sucesso.');
      carregarDados(tipo);
    } else {
      message.error('Não foi possível excluir o registro.');
    }
  };

  const colunas = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
    },
    {
      title: 'Nome',
      dataIndex: 'nome',
      key: 'nome',
    },
    {
      title: tipo === 'PJ' ? 'CNPJ' : 'CPF',
      key: 'documento',
      render: (_, record) => (tipo === 'PJ' ? record?.cnpj || '-' : record?.cpf || '-'),
    },
    {
      title: tipo === 'PJ' ? 'Porte da Empresa' : 'Data de Nascimento',
      key: 'atributoExtra',
      render: (_, record) => {
        if (tipo === 'PJ') {
          return record?.porteEmpresa || '-';
        }
        if (!record?.dataNascimento) return '-';
        const d = dayjs(record.dataNascimento);
        return d.isValid() ? d.format('DD/MM/YYYY') : record.dataNascimento;
      },
    },
    {
      title: 'E-mail',
      dataIndex: 'email',
      key: 'email',
      responsive: ['md'],
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, record) => (
        <Space wrap>
          <Link to={`/visualizar/${tipo}/${record.id}`}>
            <Button size="small" icon={<EyeOutlined />}>
              Visualizar
            </Button>
          </Link>
          <Link to={`/editar/${tipo}/${record.id}`}>
            <Button size="small" type="primary" ghost icon={<EditOutlined />}>
              Editar
            </Button>
          </Link>
          <Popconfirm
            title="Confirmar exclusão"
            description="Deseja realmente excluir este registro?"
            okText="Sim"
            cancelText="Não"
            onConfirm={() => handleExcluir(record.id)}
          >
            <Button size="small" danger icon={<DeleteOutlined />}>
              Excluir
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Listagem de Pessoas"
      extra={
        <Link to="/cadastrar">
          <Button type="primary" icon={<PlusOutlined />}>
            Novo Cadastro
          </Button>
        </Link>
      }
    >
      <Space wrap style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
        <Radio.Group
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          optionType="button"
          buttonStyle="solid"
        >
          <Radio.Button value="PF">Pessoa Física</Radio.Button>
          <Radio.Button value="PJ">Pessoa Jurídica</Radio.Button>
        </Radio.Group>

        <Input.Search
          allowClear
          placeholder="Filtrar por nome..."
          value={filtroNome}
          onChange={(e) => setFiltroNome(e.target.value)}
          style={{ width: 280 }}
        />
      </Space>

      <Table
        rowKey="id"
        columns={colunas}
        dataSource={dadosFiltrados}
        pagination={{ pageSize: 6, showSizeChanger: true }}
        scroll={{ x: true }}
      />
    </Card>
  );
}
