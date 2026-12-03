import { useState } from 'react';
import { Form, Input, Row, Col, Spin, Button, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

function calcularRegiao(uf) {
  const sigla = (uf || '').toUpperCase();
  if (['AM', 'RR', 'AP', 'PA', 'TO', 'RO', 'AC'].includes(sigla)) return 'Norte';
  if (['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA'].includes(sigla)) return 'Nordeste';
  if (['MT', 'MS', 'GO', 'DF'].includes(sigla)) return 'Centro-Oeste';
  if (['MG', 'ES', 'RJ', 'SP'].includes(sigla)) return 'Sudeste';
  if (['PR', 'SC', 'RS'].includes(sigla)) return 'Sul';
  return '';
}

export default function EnderecoFormEX({ form }) {
  const [loadingCep, setLoadingCep] = useState(false);

  const buscarCep = async (cepValor) => {
    const cepLimpo = (cepValor || '').replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      message.warning('Informe um CEP válido com 8 dígitos.');
      return;
    }

    setLoadingCep(true);
    try {
      const resp = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await resp.json();
      if (data.erro) {
        message.error('CEP não encontrado no ViaCEP.');
        return;
      }

      const uf = data.uf || '';
      form.setFieldsValue({
        endereco: {
          cep: cepLimpo,
          logradouro: data.logradouro || '',
          bairro: data.bairro || '',
          cidade: data.localidade || '',
          uf,
          regiao: calcularRegiao(uf),
        },
      });
      message.success('Endereço preenchido via ViaCEP.');
    } catch {
      message.error('Erro ao consultar o serviço ViaCEP.');
    } finally {
      setLoadingCep(false);
    }
  };

  return (
    <Spin spinning={loadingCep} tip="Consultando ViaCEP...">
      <Row gutter={16}>
        <Col xs={24} sm={10} md={8}>
          <Form.Item
            label="CEP"
            name={['endereco', 'cep']}
            rules={[{ required: true, message: 'Informe o CEP' }]}
          >
            <Input
              placeholder="00000000"
              maxLength={9}
              onBlur={(e) => {
                const limpo = e.target.value.replace(/\D/g, '');
                if (limpo.length === 8) buscarCep(limpo);
              }}
              addonAfter={
                <Button
                  type="text"
                  size="small"
                  icon={<SearchOutlined />}
                  onClick={() => buscarCep(form.getFieldValue(['endereco', 'cep']))}
                />
              }
            />
          </Form.Item>
        </Col>

        <Col xs={24} sm={14} md={12}>
          <Form.Item
            label="Logradouro"
            name={['endereco', 'logradouro']}
            rules={[{ required: true, message: 'Informe o logradouro' }]}
          >
            <Input placeholder="Rua / Avenida" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={8} md={4}>
          <Form.Item
            label="Número"
            name={['endereco', 'numero']}
            rules={[{ required: true, message: 'Nº' }]}
          >
            <Input placeholder="123" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={16} md={8}>
          <Form.Item label="Complemento" name={['endereco', 'complemento']}>
            <Input placeholder="Apto, bloco, fundos..." />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Form.Item
            label="Bairro"
            name={['endereco', 'bairro']}
            rules={[{ required: true, message: 'Informe o bairro' }]}
          >
            <Input placeholder="Bairro" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Form.Item
            label="Cidade"
            name={['endereco', 'cidade']}
            rules={[{ required: true, message: 'Informe a cidade' }]}
          >
            <Input placeholder="Cidade" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6} md={2}>
          <Form.Item
            label="UF"
            name={['endereco', 'uf']}
            rules={[{ required: true, message: 'UF' }]}
          >
            <Input
              placeholder="DF"
              maxLength={2}
              onChange={(e) => {
                const ufUpper = e.target.value.toUpperCase();
                form.setFieldsValue({
                  endereco: { uf: ufUpper, regiao: calcularRegiao(ufUpper) },
                });
              }}
            />
          </Form.Item>
        </Col>

        <Col xs={12} sm={10} md={4}>
          <Form.Item label="Região" name={['endereco', 'regiao']}>
            <Input readOnly placeholder="Região" />
          </Form.Item>
        </Col>
      </Row>
    </Spin>
  );
}
