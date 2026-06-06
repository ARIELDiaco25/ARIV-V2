import { Col, Form, Input, Row, Select, Space } from "antd";
import type { ComponentProps } from "./CustomerModal";
import { useContext, useEffect } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import TextArea from "antd/es/input/TextArea";
import type { SearchSectionFormValues } from "../../interfaces/forms.type";
import { Validate } from "../../@types/catalogs.types";

interface InusualCustomerSectionProps extends ComponentProps {
  searchValues?: SearchSectionFormValues | null;
}

export const InusualCustomerSection = ({ catalogs, form, searchValues }: InusualCustomerSectionProps) => {
  const { session } = useContext(RenuevoContext);

  const styleFormItem = {
    customerType: {
      labelCol: {
        xs: { span: 6 },
        sm: { span: 9 },
        md: { span: 9 },
        lg: { span: 9 },
      },
      wrapperCol: {
        xs: { span: 18 },
        sm: { span: 15 },
        md: { span: 15 },
        lg: { span: 15 },
      },
    },
    documentType: {
      labelCol: {
        xs: { span: 6 },
        sm: { span: 9 },
        md: { span: 9 },
        lg: { span: 9 },
      },
      wrapperCol: {
        xs: { span: 18 },
        sm: { span: 15 },
        md: { span: 15 },
        lg: { span: 15 },
      },
    },
    number: {
      labelCol: {
        xs: { span: 6 },
        sm: { span: 9 },
        md: { span: 9 },
        lg: { span: 9 },
      },
      wrapperCol: {
        xs: { span: 18 },
        sm: { span: 15 },
        md: { span: 15 },
        lg: { span: 15 },
      },
    },
  };

  console.log(catalogs.validadores[Validate.Documento][1].abreviatura);

  useEffect(() => {
    if (!searchValues) return;

    form.setFieldsValue({
      inptInusualCustomerType: 1,
      inptInusualCI: searchValues.inptSearchCI,
      inptInusualDocument: searchValues.inptSearchDocument,
      inptInusualComplement: searchValues.inptSearchComplement,
      inptInusualExtent: searchValues.inptSearchExtent,
      inptInusualAgency: session.CodigoAgenciaCore,
      ipntInusualUser: session.UsuarioNBCore,
    });
  }, [searchValues]);

  return (
    <div className="container-customer-section">
      <Form form={form}>
        <Row>
          <Col xs={24} sm={{ span: 12, order: 1 }}>
            <Form.Item
              {...styleFormItem.customerType}
              label="Tipo de Persona"
              className="form__item form__itemCustomerModal"
              name="inptInusualCustomerType"
              required
              rules={[{ required: true, message: "El tipo de persona es obligatorio" }]}
            >
              <Select
                size="small"
                className="form__item--select"
                open={false}
                options={catalogs.tiposPersona.map((el) => ({ label: el.descripcion, value: el.codigo }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 2 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Tipo de Documento"
              className="form__item form__itemCustomerModal"
              name="inptInusualDocument"
              required
              rules={[{ required: true, message: "El tipo de documento es obligatorio" }]}
            >
              <Select
                size="small"
                className="form__item--select"
                open={false}
                options={catalogs.tipoDocumento.map((el) => ({ label: el.descripcion, value: el.codigo }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 3 }}>
            <Form.Item
              {...styleFormItem.number}
              label="Nro. Documento"
              className="form__item form__itemCustomerModal"
              required
              rules={[{ required: true, message: "El numero de documento es obligatorio" }]}
            >
              <Space.Compact size="small" className="w-100">
                <Form.Item
                  name="inptInusualCI"
                  noStyle
                  rules={[
                    { required: true, message: "Campo requerido" },
                    { pattern: /^[0-9]+$/, message: "Solo números" },
                  ]}
                >
                  <Input
                    className="form__input form__input--small"
                    size="small"
                    readOnly
                    autoComplete="off"
                    placeholder="12345678"
                    maxLength={Number(catalogs.validadores[Validate.Documento][1].abreviatura)}
                  />
                </Form.Item>
                <Form.Item
                  name="inptInusualComplement"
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
                    className="form__input form__input--complement"
                    size="small"
                    placeholder="V8"
                    maxLength={2}
                    inputMode="text"
                    autoComplete="off"
                    readOnly
                  />
                </Form.Item>
                <Form.Item
                  name="inptInusualExtent"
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
                    className="form__input--select"
                    size="small"
                    open={false}
                    placeholder="LP"
                    options={catalogs.extensiones.map((el) => ({ label: el.codigo, value: el.codigo }))}
                  />
                </Form.Item>
              </Space.Compact>
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 5 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Nombres"
              className="form__item form__itemCustomerModal"
              name="inptInusualName"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El nombre es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NOMBRE" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 7 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Apellido Paterno"
              className="form__item form__itemCustomerModal"
              name="inptInusualFirstLastName"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El apellido paterno es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL APELLIDO PATERNO" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 9 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Apellido Materno"
              className="form__item form__itemCustomerModal"
              name="inptInusualSecondLastName"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El apellido materno es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL APELLIDO PATERNO" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 13 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Apellido Casada"
              className="form__item form__itemCustomerModal"
              name="inptInusualMarriedLastName"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: false, message: "El apellido de casada es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL APELLIDO DE CASADA" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 11 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Estado Civil"
              className="form__item form__itemCustomerModal"
              name="inptInusualMaritalStatus"
              required
              rules={[{ required: true, message: "El estado civil es obligatorio" }]}
            >
              <Select
                size="small"
                className="form__item form__item--select"
                placeholder="SELECCIONE EL ESTADO CIVIL"
                options={catalogs.estadosCiviles.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                showSearch={{
                  filterOption: (input, option) => {
                    const children = option?.label?.toString().toLocaleUpperCase() || "";
                    return children.includes(input.toLocaleUpperCase());
                  },
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 10 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Teléfono"
              className="form__item form__itemCustomerModal"
              name="inptInusualPhone"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El número de teléfono es obligatorio" },
                {
                  pattern: /^[0-9]+$/,
                  message: "Solo se permiten números",
                },
                {
                  min: 8,
                  message: "Debe tener al menos 8 números",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NÚMERO DE TELÉFONO" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 4 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Nacionalidad"
              className="form__item form__itemCustomerModal"
              name="inptInusualNationality"
              required
              rules={[{ required: true, message: "La nacionalidad es obligatoria" }]}
            >
              <Select
                size="small"
                className="form__item form__item--select"
                placeholder="SELECCIONE LA NACIONALIDAD"
                options={catalogs.nacionalidades.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                showSearch={{
                  filterOption: (input, option) => {
                    const children = option?.label?.toString().toLocaleUpperCase() || "";
                    return children.includes(input.toLocaleUpperCase());
                  },
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 8 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Profesión"
              className="form__item form__itemCustomerModal"
              name="inptInusualProfession"
              required
              rules={[{ required: true, message: "La profesión es obligatoria" }]}
            >
              <Select
                size="small"
                className="form__item form__item--select"
                placeholder="SELECCIONE LA PROFESIÓN"
                options={catalogs.profesiones.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                showSearch={{
                  filterOption: (input, option) => {
                    const children = option?.label?.toString().toLocaleUpperCase() || "";
                    return children.includes(input.toLocaleUpperCase());
                  },
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 12 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Empresa"
              className="form__item form__itemCustomerModal"
              name="inptInusualCompany"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La empresa es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NOMBRE DE LA EMPRESA" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 6 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Actividad"
              className="form__item form__itemCustomerModal"
              name="inptInusualActivity"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La actividad es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA ACTIVIDAD" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 14 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Cargo"
              className="form__item form__itemCustomerModal"
              name="inptInusualPosition"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El cargo es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 2,
                  message: "Debe tener al menos 2 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL CARGO" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 15 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Dirección Principal"
              className="form__item form__itemCustomerModal"
              name="inptInusualPrimaryAddress"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La dirección principal es obligatoria" },
                {
                  pattern: /^[A-Za-z0-9ÁÉÍÓÚÑáéíóúñ\s#\-,./]+$/,
                  message: "Caracteres no válidos en la dirección",
                },
                {
                  min: 15,
                  message: "La dirección debe tener al menos 15 caracteres",
                },
              ]}
            >
              <TextArea
                rows={3}
                style={{ resize: "none" }}
                size="small"
                maxLength={Number(catalogs.validadores[Validate.OrigenDestino][1].abreviatura)}
                placeholder="INGRESE LA DIRECCIÓN PRINCIPAL"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={{ span: 12, order: 16 }}>
            <Form.Item
              {...styleFormItem.documentType}
              label="Dirección Laboral"
              className="form__item form__itemCustomerModal"
              name="inptInusualWorkAddress"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La dirección laboral es obligatoria" },
                {
                  pattern: /^[A-Za-z0-9ÁÉÍÓÚÑáéíóúñ\s#\-,./]+$/,
                  message: "Caracteres no válidos en la dirección",
                },
                {
                  min: 15,
                  message: "La dirección debe tener al menos 15 caracteres",
                },
              ]}
            >
              <TextArea
                rows={3}
                style={{ resize: "none" }}
                size="small"
                maxLength={Number(catalogs.validadores[Validate.OrigenDestino][1].abreviatura)}
                placeholder="INGRESE LA DIRECCIÓN LABORAL"
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item name="inptInusualAgency" hidden>
          <Input></Input>
        </Form.Item>
        <Form.Item name="ipntInusualUser" hidden>
          <Input></Input>
        </Form.Item>
      </Form>
    </div>
  );
};
