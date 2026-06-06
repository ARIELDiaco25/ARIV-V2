import { Col, Empty, Form, Input, Row, Table, type TableColumnsType } from "antd";
import { RnvLoading } from "../../../01.dynasty/components/UI/templates";
import type { FormInstance } from "antd/lib/form";
import type { SearchSavingAccountsFormValues } from "../../interfaces/forms.type";
import type { SavingAccounts } from "../../interfaces/data";

interface DebitAccountFieldsProps {
  form: FormInstance<SearchSavingAccountsFormValues>;
  isLoading: boolean;
  data: SavingAccounts[];
  onSelectAccount: (data: SavingAccounts) => void;
}

export const DebitAccountFields = ({ form, isLoading, data, onSelectAccount }: DebitAccountFieldsProps) => {
  const styleFormItem = {
    account: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 6 },
        lg: { span: 9 },
        xl: { span: 9 },
      },
      wrapperCol: {
        sm: { span: 17 },
        md: { span: 17 },
        lg: { span: 15 },
        xl: { span: 15 },
      },
    },
    documentNumber: {
      labelCol: {
        sm: { span: 8 },
        md: { span: 8 },
        lg: { span: 12 },
        xl: { span: 12 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 16 },
        lg: { span: 12 },
        xl: { span: 12 },
      },
    },
    name: {
      labelCol: {
        sm: { span: 3 },
        md: { span: 3 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 21 },
        md: { span: 21 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
  };

  const mainColumns: TableColumnsType<SavingAccounts> = [
    {
      title: "N° Cuenta",
      dataIndex: "numeroCuenta",
    },
    {
      title: "Nombre",
      dataIndex: "nombreCliente",
    },
    {
      title: "N° Documento",
      dataIndex: "numeroDocumento",
    },
  ];

  return (
    <RnvLoading rnv_Loading={isLoading}>
      <Form form={form} layout="horizontal">
        <Row>
          <Col xs={24} sm={24} md={24} lg={8} xl={8} className="form__item form__item--debit">
            <Form.Item
              {...styleFormItem.name}
              label="Nombre"
              name="inptName"
              dependencies={["inptAccount", "inptDocumentNumber"]}
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const account = getFieldValue("inptAccount");
                    const document = getFieldValue("inptDocumentNumber");
                    if (!value && !account && !document) {
                      return Promise.reject("Ingrese al menos un criterio de búsqueda");
                    }
                    if (value && !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)) {
                      return Promise.reject("Solo se permiten letras");
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <Input size="small"></Input>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={12} lg={8} xl={8}>
            <Form.Item
              {...styleFormItem.account}
              label="N° Cuenta"
              name="inptAccount"
              className="form__item form__item--debit form__item form__item--number"
              dependencies={["inptName", "inptDocumentNumber"]}
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const name = getFieldValue("inptName");
                    const document = getFieldValue("inptDocumentNumber");
                    if (!value && !name && !document) return Promise.reject("");
                    if (value && !/^\d+$/.test(value)) {
                      return Promise.reject("Solo se permiten números");
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <Input maxLength={15} size="small"></Input>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={12} lg={8} xl={8}>
            <Form.Item
              {...styleFormItem.documentNumber}
              label="N° Documento"
              name="inptDocumentNumber"
              className="form__item form__item--debit form__item form__item--number"
              dependencies={["inptName", "inptAccount"]}
              rules={[
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const name = getFieldValue("inptName");
                    const account = getFieldValue("inptAccount");
                    if (!value && !name && !account) return Promise.reject("");
                    if (value && !/^\d+$/.test(value)) {
                      return Promise.reject("Solo se permiten números");
                    }
                    return Promise.resolve();
                  },
                }),
              ]}
            >
              <Input maxLength={15} size="small"></Input>
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <div className="divider"></div>
      <Table<SavingAccounts>
        size="small"
        rowKey="numeroCuenta"
        columns={mainColumns}
        dataSource={data.length > 0 ? data : []}
        locale={{
          emptyText: <Empty description="No hay cuentas disponibles. Intente ajustar los filtros." />,
        }}
        onRow={(record) => ({
          onClick: () => {
            onSelectAccount(record);
          },
          style: {
            cursor: "pointer",
          },
        })}
      ></Table>
    </RnvLoading>
  );
};
