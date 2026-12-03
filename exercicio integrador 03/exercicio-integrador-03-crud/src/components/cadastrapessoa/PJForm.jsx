import { Form, Input, Select, DatePicker, Row, Col, Card } from 'antd';

const OPCOES_PORTE = [
  { label: 'MEI', value: 'MEI' },
  { label: 'ME', value: 'ME' },
  { label: 'EPP', value: 'EPP' },
  { label: 'Médio', value: 'Médio' },
  { label: 'Grande', value: 'Grande' },
];

export default function PJForm() {
  return (
    <Card size="small" title="Dados de Pessoa Jurídica" style={{ marginBottom: 16 }}>
      <Row gutter={16}>
        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="CNPJ"
            name="cnpj"
            rules={[
              { required: true, message: 'Informe o CNPJ' },
              {
                transform: (v) => (v ? v.replace(/\D/g, '') : ''),
                pattern: /^\d{14}$/,
                message: 'CNPJ deve conter 14 dígitos',
              },
            ]}
          >
            <Input placeholder="Somente números (14 dígitos)" maxLength={18} />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="Porte da Empresa"
            name="porteEmpresa"
            rules={[{ required: true, message: 'Selecione o porte da empresa' }]}
          >
            <Select options={OPCOES_PORTE} placeholder="Selecione o porte" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="Inscrição Estadual (Número)"
            name={['ie', 'numero']}
            rules={[{ required: true, message: 'Informe a IE' }]}
          >
            <Input placeholder="Número da IE" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Form.Item
            label="Estado (UF)"
            name={['ie', 'estado']}
            rules={[{ required: true, message: 'UF' }]}
          >
            <Input placeholder="DF" maxLength={2} />
          </Form.Item>
        </Col>

        <Col xs={12} sm={18} md={8}>
          <Form.Item label="Data de Registro da IE" name={['ie', 'dataRegistro']}>
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} placeholder="Opcional" />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
}
