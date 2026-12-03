import { Form, Input, Button, Space, Card } from 'antd';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';

export default function TelefoneListOO() {
  return (
    <Card size="small" title="Telefones" style={{ marginBottom: 16 }}>
      <Form.List name="telefones">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Space key={key} align="baseline" wrap style={{ display: 'flex', marginBottom: 8 }}>
                <Form.Item
                  {...restField}
                  name={[name, 'ddd']}
                  label="DDD"
                  rules={[
                    { required: true, message: 'DDD' },
                    { pattern: /^\d{2}$/, message: '2 dígitos' },
                  ]}
                >
                  <Input placeholder="61" maxLength={2} style={{ width: 80 }} />
                </Form.Item>

                <Form.Item
                  {...restField}
                  name={[name, 'numero']}
                  label="Número"
                  rules={[
                    { required: true, message: 'Número' },
                    { pattern: /^\d{8,9}$/, message: '8 ou 9 dígitos' },
                  ]}
                >
                  <Input placeholder="999999999" maxLength={9} style={{ width: 170 }} />
                </Form.Item>

                {fields.length > 1 && (
                  <Button
                    type="text"
                    danger
                    icon={<MinusCircleOutlined />}
                    onClick={() => remove(name)}
                  />
                )}
              </Space>
            ))}

            <Button
              type="dashed"
              onClick={() => add({ ddd: '', numero: '' })}
              icon={<PlusOutlined />}
            >
              Adicionar telefone
            </Button>
          </>
        )}
      </Form.List>
    </Card>
  );
}
