import React, { useState } from "react";
import { Form, Input, Button, Card, Typography } from "antd";
import "antd/dist/reset.css";

const { Title, Paragraph } = Typography;

function App() {
  const [form] = Form.useForm();
  const [data, setData] = useState(null);

  const onFinish = (values) => {
    setData(values);
    form.resetFields();
  };

  return (
    <div
      style={{
        maxWidth: 450,
        margin: "50px auto",
        padding: 20,
        background: "#fafafa",
        borderRadius: 10,
      }}
    >
      <Title level={2} style={{ textAlign: "center" }}>
        Форма с использованием Ant Design
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        style={{ marginBottom: 20 }}
      >
        <Form.Item
          label="Имя"
          name="name"
          rules={[{ required: true, message: "Пожалуйста, введите имя" }]}
        >
          <Input placeholder="Введите имя" />
        </Form.Item>

        <Form.Item
          label="Описание"
          name="description"
          rules={[{ required: true, message: "Пожалуйста, введите описание" }]}
        >
          <Input.TextArea placeholder="Введите описание" rows={3} />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            style={{ maxWidth: "150px" }}
          >
            Отправить
          </Button>
        </Form.Item>
      </Form>

      {data && (
        <Card title="Отправленные данные" bordered={true}>
          <Paragraph>
            <strong>Имя:</strong> {data.name}
          </Paragraph>
          <Paragraph>
            <strong>Описание:</strong> {data.description}
          </Paragraph>
        </Card>
      )}
    </div>
  );
}

export default App;
