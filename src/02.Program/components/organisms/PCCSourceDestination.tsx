import { Col, Form, Row } from "antd";
import TextArea from "antd/es/input/TextArea";
import type { ComponentPropsPCC } from "./PCC01Modal";

interface PCCSourceDestinationProps extends ComponentPropsPCC {}

export const PCCSourceDestination = ({ form }: PCCSourceDestinationProps) => {
  const styleFormItem = {
    labelCol: {
      xs: { span: 24 },
      sm: { span: 24 },
      md: { span: 24 },
      lg: { span: 24 },
    },
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 24 },
      md: { span: 24 },
      lg: { span: 24 },
    },
  };
  return (
    <Form form={form}>
      <Row gutter={{ md: 12 }}>
        <Col xs={24} sm={12} md={12}>
          <Form.Item
            {...styleFormItem}
            label="Origen de Fondos"
            className="form__item form__item--txtleftf"
            name="inptPCCOriginFounds"
            normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          >
            <TextArea size="small" rows={3} style={{ resize: "none" }} />
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={12}>
          <Form.Item
            {...styleFormItem}
            label="Destino de Fondos"
            className="form__item form__item--txtleftf"
            name="inptPCCDestinationFounds"
            normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          >
            <TextArea size="small" rows={3} style={{ resize: "none" }} />
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};
