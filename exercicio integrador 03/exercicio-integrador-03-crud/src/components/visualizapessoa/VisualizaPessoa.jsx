import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, Descriptions, Button, Space, List, Tag, Empty } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

const pfDao = new PFDAOLocal();
const pjDao = new PJDAOLocal();

export default function VisualizaPessoa() {
  const { tipo, id } = useParams();
  const navigate = useNavigate();

  const tipoUpper = (tipo || 'PF').toUpperCase();
  const dao = tipoUpper === 'PJ' ? pjDao : pfDao;
  const pessoa = dao.listar().find((item) => String(item?.id) === String(id));

  if (!pessoa) {
    return (
      <Card title="Detalhes da Pessoa">
        <Empty description="Registro não encontrado." />
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/listar')} style={{ marginTop: 16 }}>
          Voltar à listagem
        </Button>
      </Card>
    );
  }

  const end = pessoa?.endereco;
  const telefones = Array.isArray(pessoa?.telefones) ? pessoa.telefones : [];

  const dataNascFormatada = pessoa?.dataNascimento
    ? dayjs(pessoa.dataNascimento).isValid()
      ? dayjs(pessoa.dataNascimento).format('DD/MM/YYYY')
      : pessoa.dataNascimento
    : '-';

  return (
    <Card
      title={
        <Space>
          <span>Detalhes de {pessoa?.nome}</span>
          <Tag color={tipoUpper === 'PJ' ? 'blue' : 'green'}>{tipoUpper}</Tag>
        </Space>
      }
      extra={
        <Space>
          <Link to={`/editar/${tipoUpper}/${pessoa.id}`}>
            <Button type="primary" icon={<EditOutlined />}>
              Editar
            </Button>
          </Link>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/listar')}>
            Voltar à listagem
          </Button>
        </Space>
      }
    >
      <Descriptions bordered column={{ xs: 1, sm: 2 }} style={{ marginBottom: 20 }}>
        <Descriptions.Item label="ID">{pessoa?.id}</Descriptions.Item>
        <Descriptions.Item label="Nome">{pessoa?.nome || '-'}</Descriptions.Item>
        <Descriptions.Item label="E-mail">{pessoa?.email || '-'}</Descriptions.Item>

        {tipoUpper === 'PF' ? (
          <>
            <Descriptions.Item label="CPF">{pessoa?.cpf || '-'}</Descriptions.Item>
            <Descriptions.Item label="Data de Nascimento">{dataNascFormatada}</Descriptions.Item>
            <Descriptions.Item label="Título de Eleitor">
              {pessoa?.titulo?.numero || '-'} (Zona: {pessoa?.titulo?.zona || '-'} / Seção:{' '}
              {pessoa?.titulo?.secao || '-'})
            </Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label="CNPJ">{pessoa?.cnpj || '-'}</Descriptions.Item>
            <Descriptions.Item label="Porte da Empresa">{pessoa?.porteEmpresa || '-'}</Descriptions.Item>
            <Descriptions.Item label="Inscrição Estadual">
              {pessoa?.ie?.numero || '-'} ({pessoa?.ie?.estado || '-'})
            </Descriptions.Item>
          </>
        )}

        <Descriptions.Item label="Endereço Completo" span={2}>
          {end
            ? `${end?.logradouro || ''}, ${end?.numero || 's/n'}${
                end?.complemento ? ` - ${end.complemento}` : ''
              } — ${end?.bairro || ''}, ${end?.cidade || ''}/${end?.uf || ''} (${
                end?.regiao || ''
              }) — CEP: ${end?.cep || ''}`
            : 'Endereço não informado'}
        </Descriptions.Item>
      </Descriptions>

      <Card size="small" title="Telefones">
        {telefones.length === 0 ? (
          <span>Nenhum telefone cadastrado.</span>
        ) : (
          <List
            size="small"
            dataSource={telefones}
            renderItem={(tel, idx) => (
              <List.Item key={idx}>
                ({tel?.ddd || '--'}) {tel?.numero || '---------'}
              </List.Item>
            )}
          />
        )}
      </Card>
    </Card>
  );
}
