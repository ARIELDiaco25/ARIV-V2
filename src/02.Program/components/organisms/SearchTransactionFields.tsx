import { Col, Empty, Form, Input, Row, Table, type FormInstance } from "antd";
import { RnvLoading } from "../../../01.dynasty/components/UI/templates";

interface SearchTransactionModalProps {
  form: FormInstance;
}

export const SearchTransactionModal = ({ form }: SearchTransactionModalProps) => {
  const styleFormItem = {
    transaction: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 8 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 15 },
        lg: { span: 15 },
        xl: { span: 15 },
      },
    },
    debitAccount: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 8 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 16 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    destinationAccount: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 8 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 16 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    status: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 8 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 15 },
        lg: { span: 15 },
        xl: { span: 15 },
      },
    },
  };

  const mainColumns = [
    {
      title: "Transacción",
    },
    {
      title: "Cuenta",
    },
    {
      title: "Nombre",
    },
    {
      title: "Entidad",
    },
    {
      title: "Importe",
    },
    {
      title: "Acciones",
    },
  ];
  return (
    <RnvLoading rnv_Loading={false}>
      <Form form={form} layout="horizontal">
        <Row>
          <Col xs={24} sm={24} md={12}>
            <Form.Item {...styleFormItem.transaction} label="Transacción" className="form__item">
              <Input size="small"></Input>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item {...styleFormItem.debitAccount} label="Cuenta Débito" className="form__item">
              <Input size="small"></Input>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item {...styleFormItem.status} label="Estado" className="form__item">
              <Input size="small"></Input>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item {...styleFormItem.destinationAccount} label="Cuenta Destino" className="form__item">
              <Input size="small"></Input>
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <div className="divider"></div>

      <Table
        columns={mainColumns}
        locale={{
          emptyText: <Empty description="No hay transacciones disponibles. Intente ajustar los filtros." />,
        }}
      />
    </RnvLoading>
  );
};
