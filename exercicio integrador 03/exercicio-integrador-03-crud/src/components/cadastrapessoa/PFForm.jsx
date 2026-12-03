import { Form, Input, DatePicker, Row, Col, Card } from 'antd';

export default function PFForm() {
  return (
    <Card size="small" title="Dados de Pessoa Física" style={{ marginBottom: 16 }}>
      <Row gutter={16}>
        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="CPF"
            name="cpf"
            rules={[
              { required: true, message: 'Informe o CPF' },
              {
                transform: (v) => (v ? v.replace(/\D/g, '') : ''),
                pattern: /^\d{11}$/,
                message: 'CPF deve conter 11 dígitos',
              },
            ]}
          >
            <Input placeholder="Somente números (11 dígitos)" maxLength={14} />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="Data de Nascimento"
            name="dataNascimento"
            rules={[{ required: true, message: 'Selecione a data de nascimento' }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} placeholder="Selecione a data" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={8}>
          <Form.Item
            label="Título de Eleitor (Número)"
            name={['titulo', 'numero']}
            rules={[
              { required: true, message: 'Informe o número do título' },
              {
                transform: (v) => (v ? v.replace(/\D/g, '') : ''),
                pattern: /^\d{12}$/,
                message: '12 dígitos',
              },
            ]}
          >
            <Input placeholder="12 dígitos" maxLength={14} />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Form.Item
            label="Zona"
            name={['titulo', 'zona']}
            rules={[{ required: true, message: 'Zona' }]}
          >
            <Input placeholder="001" maxLength={4} />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6} md={4}>
          <Form.Item
            label="Seção"
            name={['titulo', 'secao']}
            rules={[{ required: true, message: 'Seção' }]}
          >
            <Input placeholder="0010" maxLength={4} />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
}
