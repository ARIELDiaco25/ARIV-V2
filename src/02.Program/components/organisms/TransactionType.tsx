import { mdiFolderAccount } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Col, DatePicker, Flex, Form, Input, Row, Select } from "antd";
import type { Concepts } from "../../interfaces/data";

export interface TransactionConcepts {
  camera: Concepts[];
  product: Concepts[];
}

interface TransactionTypeProps {
  concepts: TransactionConcepts;
}

export const TransactionType = ({ concepts }: TransactionTypeProps) => {
  const styleFormItem = {
    transaction: {
      labelCol: {
        sm: { span: 8 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 15 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    camera: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 18 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
    product: {
      labelCol: {
        sm: { span: 8 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 15 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
    date: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 18 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
  };

  return (
    <>
      <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
        <Col className="col-divider divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Flex justify="center" align="center" gap={7}>
            <Icon path={mdiFolderAccount} size={1} color="#ff9d1b" />
            <span>Tipo de Transacción</span>
            <div className="divider"></div>
          </Flex>
        </Col>
        <Col className="col-divider items" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Row gutter={{ md: 12 }}>
            <Col
              xs={{ span: 24, order: 1 }}
              sm={{ span: 12, order: 1 }}
              md={{ span: 6, order: 1 }}
              lg={{ span: 6, order: 1 }}
              xl={{ span: 6, order: 1 }}
            >
              <Form.Item
                {...styleFormItem.transaction}
                label="N° Transacción"
                className="form__item"
                name="inptTransactionNumber"
              >
                <Input size="small" readOnly style={{ textAlign: "center" }} />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 2 }}
              sm={{ span: 12, order: 2 }}
              md={{ span: 6, order: 2 }}
              lg={{ span: 6, order: 2 }}
              xl={{ span: 6, order: 2 }}
            >
              <Form.Item
                {...styleFormItem.camera}
                label="Cámara"
                className="form__item"
                name="inptCamera"
                required
                rules={[{ required: true, message: "La cámara es obligatoria" }]}
              >
                <Select
                  size="small"
                  placeholder="SELECCIONE LA CÁMARA"
                  options={concepts.camera.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 3 }}
              sm={{ span: 12, order: 3 }}
              md={{ span: 6, order: 3 }}
              lg={{ span: 6, order: 3 }}
              xl={{ span: 6, order: 3 }}
            >
              <Form.Item
                {...styleFormItem.product}
                label="Producto"
                className="form__item"
                name="inptProduct"
                required
                rules={[{ required: true, message: "El producto es obligatorio" }]}
              >
                <Select
                  size="small"
                  placeholder="SELECCIONE EL PRODUCTO"
                  options={concepts.product.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 4 }}
              sm={{ span: 12, order: 4 }}
              md={{ span: 6, order: 4 }}
              lg={{ span: 6, order: 4 }}
              xl={{ span: 6, order: 4 }}
            >
              <Form.Item {...styleFormItem.date} label="Fecha" className="form__item" name="inptDate">
                <DatePicker
                  size="small"
                  className="w-100 form__datepicker"
                  inputReadOnly
                  allowClear={false}
                  open={false}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Col>
    </>
  );
};
