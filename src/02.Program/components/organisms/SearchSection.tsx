import { Button, Col, Empty, Form, Input, Row, Select, Space, Table, Tag, Tooltip, type TableColumnsType } from "antd";
import type { ComponentProps } from "./CustomerModal";
import type { Customer } from "../../interfaces/data";
import { DocumentType, Validate } from "../../@types/catalogs.types";
import { useEffect } from "react";
import { Icon } from "@mdi/react";
import { mdiPencil } from "@mdi/js";
interface SearchSectionProps extends ComponentProps {
  dataSearch?: Customer[];
}

export const SearchSection = ({ form, catalogs, dataSearch }: SearchSectionProps) => {
  const selectedDocumentType = Form.useWatch("inptSearchDocument", form);

  const styleFormItem = {
    type: {
      labelCol: {
        xs: { span: 7 },
        sm: { span: 6 },
        md: { span: 9 },
        lg: { span: 9 },
      },
      wrapperCol: {
        xs: { span: 17 },
        sm: { span: 18 },
        md: { span: 15 },
        lg: { span: 15 },
      },
    },
    number: {
      labelCol: {
        xs: { span: 7 },
        sm: { span: 6 },
        md: { span: 8 },
        lg: { span: 8 },
      },
      wrapperCol: {
        xs: { span: 17 },
        sm: { span: 18 },
        md: { span: 16 },
        lg: { span: 16 },
      },
    },
  };

  const mainColumns: TableColumnsType<Customer> = [
    {
      title: "Tipo",
      dataIndex: "tipo",
      width: 80,
      render: (text) => {
        return (
          <Tag color="blue" variant="outlined">
            {text}
          </Tag>
        );
      },
    },
    {
      title: "N° Documento",
      dataIndex: "documentoIdentidad",
      width: 150,
    },
    {
      title: "Código Agenda",
      dataIndex: "codigoCliente",
      width: 150,
    },
    {
      title: "Nombre",
      dataIndex: "nombreCompleto",
    },
    {
      title: "Acciones",
      render: (_, record) => {
        return (
          <Tooltip title="Modificar registro" color="blue">
            <Button
              className="rnv_btt_dft"
              icon={<Icon path={mdiPencil} size={1} />}
              onClick={() => console.log(record)}
            />
          </Tooltip>
        );
      },
    },
  ];

  useEffect(() => {
    if (selectedDocumentType) {
      form.resetFields(["inptSearchCI", "inptSearchComplement", "inptSearchExtent"]);
    }
  }, [selectedDocumentType]);

  return (
    <Form form={form}>
      <Row>
        <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
          <Form.Item
            {...styleFormItem.type}
            label="Tipo de Documento"
            className="form__item form__itemCustomerModal"
            name="inptSearchDocument"
            required
            rules={[{ required: true, message: "El tipo de documento es obligatorio" }]}
          >
            <Select
              size="small"
              placeholder="SELECCIONE EL TIPO DE DOCUMENTO"
              showSearch={{
                filterOption: (input, option) => {
                  const children = option?.label?.toString().toLocaleUpperCase() || "";
                  return children.includes(input.toLocaleUpperCase());
                },
              }}
              options={catalogs.tipoDocumento.map((el) => ({ label: el.descripcion, value: el.codigo }))}
            />
          </Form.Item>
        </Col>
        <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
          {![DocumentType.NIT, DocumentType.Extranjero].includes(selectedDocumentType) && (
            <Form.Item
              {...styleFormItem.number}
              label="Nro. Documento"
              required
              className="form__item form__itemCustomerModal"
            >
              <Space.Compact size="small" className="w-100">
                <Form.Item
                  name="inptSearchCI"
                  noStyle
                  rules={[
                    { required: true, message: "El número de documento es obligatorio" },
                    { pattern: /^[0-9]+$/, message: "Solo números" },
                  ]}
                >
                  <Input
                    readOnly={selectedDocumentType === undefined}
                    className="form__input form__input--small"
                    size="small"
                    autoComplete="off"
                    placeholder="12345678"
                    min={
                      selectedDocumentType === DocumentType.CI
                        ? Number(catalogs.validadores[Validate.Documento][0].abreviatura)
                        : 5
                    }
                    maxLength={
                      selectedDocumentType === DocumentType.CI
                        ? Number(catalogs.validadores[Validate.Documento][1].abreviatura)
                        : 20
                    }
                    onKeyDown={(e) => {
                      const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                      if (!/^[0-9]$/.test(e.key) && !allowed.includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </Form.Item>
                <Form.Item
                  name="inptSearchComplement"
                  noStyle
                  normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                  rules={[
                    {
                      pattern: /^[A-Z0-9]{1,3}$/,
                      message: "Solo letras (máx. 2)",
                    },
                  ]}
                >
                  <Input
                    readOnly={selectedDocumentType === undefined}
                    className="form__input form__input--complement"
                    size="small"
                    placeholder="V8"
                    maxLength={2}
                    inputMode="text"
                    onKeyDown={(e) => {
                      const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                      const current = (e.target as HTMLInputElement).value;

                      // bloquea si ya tiene 2 caracteres y no es tecla funcional
                      if (current.length >= 2 && !allowed.includes(e.key)) {
                        e.preventDefault();
                        return;
                      }

                      // bloquea no-letras
                      if (!/^[a-zA-Z0-9]$/.test(e.key) && !allowed.includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </Form.Item>
                <Form.Item
                  name="inptSearchExtent"
                  noStyle
                  normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                  rules={[
                    {
                      pattern: /^[A-Za-z]{1,3}$/,
                      message: "Solo letras (máx. 3)",
                    },
                  ]}
                >
                  <Select
                    open={selectedDocumentType ? undefined : false}
                    className="form__input--select"
                    size="small"
                    allowClear
                    placeholder="LP"
                    options={catalogs.extensiones.map((el) => ({ label: el.codigo, value: el.codigo }))}
                    onClear={() => {
                      form.setFieldValue("inptSearchExtent", undefined);
                    }}
                  />
                </Form.Item>
              </Space.Compact>
            </Form.Item>
          )}
          {[DocumentType.NIT, DocumentType.Extranjero].includes(selectedDocumentType) && (
            <Form.Item
              {...styleFormItem.number}
              name="inptSearchCI"
              label="Nro. Documento"
              rules={[
                { required: true, message: "El número de documento es obligatorio" },
                { pattern: /^[0-9]+$/, message: "Solo números" },
              ]}
            >
              {selectedDocumentType === DocumentType.Extranjero && (
                <Space.Compact className="w-100 form__compact">
                  <Space.Addon>E-</Space.Addon>
                  <Input
                    className="form__input form__input"
                    size="small"
                    autoComplete="off"
                    placeholder="12345678"
                    min={
                      selectedDocumentType === DocumentType.CI
                        ? Number(catalogs.validadores[Validate.Documento][0].abreviatura)
                        : 5
                    }
                    maxLength={
                      selectedDocumentType === DocumentType.CI
                        ? Number(catalogs.validadores[Validate.Documento][1].abreviatura)
                        : 20
                    }
                    onKeyDown={(e) => {
                      const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                      if (!/^[0-9]$/.test(e.key) && !allowed.includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </Space.Compact>
              )}
              {selectedDocumentType === DocumentType.NIT && (
                <Input
                  className="form__input form__input"
                  size="small"
                  autoComplete="off"
                  placeholder="12345678"
                  min={
                    selectedDocumentType === DocumentType.CI
                      ? Number(catalogs.validadores[Validate.Documento][0].abreviatura)
                      : 5
                  }
                  maxLength={
                    selectedDocumentType === DocumentType.CI
                      ? Number(catalogs.validadores[Validate.Documento][1].abreviatura)
                      : 20
                  }
                  onKeyDown={(e) => {
                    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                    if (!/^[0-9]$/.test(e.key) && !allowed.includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                />
              )}
            </Form.Item>
          )}
        </Col>
      </Row>
      <div className="divider"></div>
      <Table<Customer>
        size="small"
        rowKey="codigoCliente"
        columns={mainColumns}
        dataSource={dataSearch && dataSearch.length > 0 ? dataSearch : []}
        locale={{
          emptyText: <Empty description="No se encontraron resultados con los criterios ingresados."></Empty>,
        }}
      />
    </Form>
  );
};
