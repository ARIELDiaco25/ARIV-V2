import { mdiFolderAccountOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Col, DatePicker, Flex, Form, Input, InputNumber, Row, Select, Space } from "antd";
import type { ComponentProps } from "./CustomerModal";
import { useContext, useEffect } from "react";
import type { SearchSectionFormValues } from "../../interfaces/forms.type";
import { RenuevoContext } from "../../../01.dynasty/context";

interface FinancialCustomerSectionProps extends ComponentProps {
  searchValues?: SearchSectionFormValues | null;
}

export const FinancialCustomerSection = ({ catalogs, searchValues, form }: FinancialCustomerSectionProps) => {
  const { session } = useContext(RenuevoContext);
  console.log(session);
  const styleFormItem = {
    labelCol: {
      xs: { span: 24 },
      sm: { span: 24 },
      md: { span: 24 },
      lg: { span: 10 },
    },
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 24 },
      md: { span: 24 },
      lg: { span: 14 },
    },
  };

  const styleFormItemCustom = {
    address: {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 24 },
        md: { span: 24 },
        lg: { span: 5 },
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 24 },
        md: { span: 24 },
        lg: { span: 19 },
      },
    },
  };

  useEffect(() => {
    if (!searchValues) return;

    form.setFieldsValue({
      inptFinancialCustomerType: 1,
      inptFinancialCI: searchValues.inptSearchCI,
      inptFinancialDocument: searchValues.inptSearchDocument,
      inptFinancialComplement: searchValues.inptSearchComplement,
      inptFinancialExtent: searchValues.inptSearchExtent,
      inptFinancialAgency: session.CodigoAgenciaCore,
      ipntFinancialUser: session.UsuarioNBCore,
    });
  }, [searchValues]);

  return (
    <div>
      <Form form={form}>
        <Row gutter={{ sm: 16, lg: 0 }}>
          <Col className="col-divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Flex justify="center" align="center" gap={7}>
              <Icon path={mdiFolderAccountOutline} size={1} color="#ff9d1b" />
              <span>Datos de identificación</span>
              <div className="divider"></div>
            </Flex>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <div className="divider"></div>
          </Col>
          <Col
            xs={{ span: 24, order: 1 }}
            sm={{ span: 12, order: 1 }}
            md={{ span: 6, order: 1 }}
            lg={{ span: 8, order: 1 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Tipo de Persona"
              className="form__item form__item--labelAlign"
              name="inptFinancialCustomerType"
              required
              rules={[{ required: true, message: "El tipo de persona es obligatorio" }]}
            >
              <Select
                size="small"
                open={false}
                placeholder="SELECCIONE EL TIPO DE PERSONA"
                options={catalogs.tiposPersona.map((el) => ({ label: el.descripcion, value: el.codigo }))}
              />
            </Form.Item>
          </Col>
          <Col
            xs={{ span: 24, order: 2 }}
            sm={{ span: 12, order: 2 }}
            md={{ span: 6, order: 2 }}
            lg={{ span: 8, order: 2 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Tipo de Documento"
              className="form__item form__item--labelAlign"
              name="inptFinancialDocument"
              required
              rules={[{ required: true, message: "El tipo de documento es obligatorio" }]}
            >
              <Select
                size="small"
                open={false}
                placeholder="SELECCIONE EL TIPO DE DOCUMENTO"
                options={catalogs.tipoDocumento.map((el) => ({ label: el.descripcion, value: el.codigo }))}
              />
            </Form.Item>
          </Col>
          <Col
            xs={{ span: 24, order: 3 }}
            sm={{ span: 12, order: 3 }}
            md={{ span: 6, order: 3 }}
            lg={{ span: 8, order: 3 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Nro. Documento"
              className="form__item form__item--labelAlign"
              required
              rules={[{ required: true, message: "El número de documento es obligatorio" }]}
            >
              <Space.Compact size="small" className="w-100">
                <Form.Item
                  noStyle
                  name="inptFinancialCI"
                  rules={[
                    { required: true, message: "Campo requerido" },
                    { pattern: /^[0-9]+$/, message: "Solo números" },
                  ]}
                >
                  <Input readOnly size="small" className="form__input form__input--small" placeholder="123456789" />
                </Form.Item>
                <Form.Item
                  noStyle
                  name="inptFinancialComplement"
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
                  noStyle
                  name="inptFinancialExtent"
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
          <Col
            xs={{ span: 24, order: 5 }}
            sm={{ span: 12, order: 5 }}
            md={{ span: 6, order: 5 }}
            lg={{ span: 8, order: 4 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Nombres"
              className="form__item form__item--labelAlign"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              required
              name="inptFinancialName"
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
          <Col
            xs={{ span: 24, order: 6 }}
            sm={{ span: 12, order: 6 }}
            md={{ span: 6, order: 6 }}
            lg={{ span: 8, order: 5 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Apellido Paterno"
              name="inptFinancialFirstLastName"
              className="form__item form__item--labelAlign"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              required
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
          <Col
            xs={{ span: 24, order: 7 }}
            sm={{ span: 12, order: 7 }}
            md={{ span: 6, order: 7 }}
            lg={{ span: 8, order: 6 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Apellido Materno"
              name="inptFinancialSecondLastName"
              className="form__item form__item--labelAlign"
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
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL APELLIDO MATERNO" />
            </Form.Item>
          </Col>
          <Col
            xs={{ span: 24, order: 8 }}
            sm={{ span: 12, order: 8 }}
            md={{ span: 6, order: 8 }}
            lg={{ span: 8, order: 8 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Apellido Casada"
              name="inptFinancialMarriedLastName"
              className="form__item form__item--labelAlign"
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: false, message: "El apellido materno es obligatorio" },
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
          <Col
            xs={{ span: 24, order: 9 }}
            sm={{ span: 12, order: 9 }}
            md={{ span: 6, order: 9 }}
            lg={{ span: 8, order: 9 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Fecha Nacimiento"
              name="inptFinancialBirthDate"
              className="form__item form__item--labelAlign"
              required
              rules={[{ required: true, message: "La fecha de nacimiento es obligatoria" }]}
            >
              <DatePicker placeholder="SELECCIONAR FECHA" size="small" className="w-100 form__item--datepicker" />
            </Form.Item>
          </Col>
          <Col
            xs={{ span: 24, order: 10 }}
            sm={{ span: 12, order: 10 }}
            md={{ span: 6, order: 10 }}
            lg={{ span: 8, order: 10 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Lugar Nacimiento"
              name="inptFinancialBirthPlace"
              className="form__item form__item--labelAlign"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El lugar de nacimiento es obligatorio" },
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
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL LUGAR DE NACIMIENTO" />
            </Form.Item>
          </Col>
          <Col
            xs={{ span: 24, order: 11 }}
            sm={{ span: 12, order: 11 }}
            md={{ span: 6, order: 11 }}
            lg={{ span: 8, order: 11 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Nacionalidad"
              className="form__item form__item--labelAlign"
              name="inptFinancialNationality"
              rules={[{ required: true, message: "La nacionalidad es obligatoria" }]}
            >
              <Select
                size="small"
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
          <Col
            xs={{ span: 24, order: 4 }}
            sm={{ span: 12, order: 4 }}
            md={{ span: 6, order: 4 }}
            lg={{ span: 8, order: 7 }}
          >
            <Form.Item
              {...styleFormItem}
              label="Estado Civil"
              className="form__item form__item--labelAlign"
              name="inptFinancialMaritalStatus"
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
        </Row>
        <Row gutter={{ sm: 16, lg: 0 }}>
          <Col className="col-divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Flex justify="center" align="center" gap={7}>
              <Icon path={mdiFolderAccountOutline} size={1} color="#ff9d1b" />
              <span>Datos de Contacto y Domicilio</span>
              <div className="divider"></div>
            </Flex>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <div className="divider"></div>
          </Col>
          <Col xs={{ span: 24, order: 1 }} sm={{ span: 12, order: 5 }} md={{ span: 8, order: 2 }}>
            <Form.Item
              {...styleFormItem}
              label="Teléfono"
              name="inptFinancialPhone"
              className="form__item form__item--labelAlign"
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
          <Col xs={{ span: 24, order: 2 }} sm={{ span: 24, order: 1 }} md={{ span: 16, order: 1 }}>
            <Form.Item
              {...styleFormItemCustom.address}
              label="Dirección Domicilio"
              name="inptFinancialAddress"
              className="form__item form__item--labelAlign"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La dirección de domicilio es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 10,
                  message: "Debe tener al menos 10 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DIRECCIÓN DEL DOMICILIO" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 3 }} sm={{ span: 12, order: 2 }} md={{ span: 8, order: 3 }}>
            <Form.Item
              {...styleFormItem}
              label="Zona"
              name="inptFinancialZone"
              className="form__item form__item--labelAlign"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La zona es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 5,
                  message: "Debe tener al menos 5 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA ZONA" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 4 }} sm={{ span: 12, order: 3 }} md={{ span: 8, order: 4 }}>
            <Form.Item
              {...styleFormItem}
              label="Ciudad"
              name="inptFinancialCity"
              className="form__item form__item--labelAlign"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La ciudad es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 5,
                  message: "Debe tener al menos 5 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA CIUDAD" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 5 }} sm={{ span: 12, order: 4 }} md={{ span: 8, order: 5 }}>
            <Form.Item
              {...styleFormItem}
              label="Residencia"
              className="form__item form__item--labelAlign"
              name="inptFinancialCountry"
              required
              rules={[{ required: true, message: "El residencia es obligatoria" }]}
            >
              <Select
                size="small"
                placeholder="SELECCIONE EL PAÍS"
                options={catalogs.residencias.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                showSearch={{
                  filterOption: (input, option) => {
                    const children = option?.label?.toString().toLocaleUpperCase() || "";
                    return children.includes(input.toLocaleUpperCase());
                  },
                }}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={{ sm: 16, lg: 0 }}>
          <Col className="col-divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <Flex justify="center" align="center" gap={7}>
              <Icon path={mdiFolderAccountOutline} size={1} color="#ff9d1b" />
              <span>Información Laboral y Económica</span>
              <div className="divider"></div>
            </Flex>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
            <div className="divider"></div>
          </Col>
          <Col xs={{ span: 24, order: 1 }} sm={{ span: 12, order: 1 }} md={{ span: 8, order: 1 }}>
            <Form.Item
              {...styleFormItem}
              label="Profesión"
              className="form__item form__item--labelAlign"
              name="inptFinancialProfession"
              required
              rules={[{ required: true, message: "La profesión es obligatoria" }]}
            >
              <Select
                size="small"
                placeholder="SELECCIONE LA PROFESIÓN"
                options={catalogs.profesiones.map((el) => ({ label: el.descripcion, value: el.codigo }))}
              />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 2 }} sm={{ span: 12, order: 2 }} md={{ span: 8, order: 2 }}>
            <Form.Item
              {...styleFormItem}
              label="Actividad Económica"
              className="form__item form__item--labelAlign"
              name="inptFinancialActivity"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La actividad económica es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 15,
                  message: "Debe tener al menos 15 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA ACTIVIDAD ECONÓMICA" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 3 }} sm={{ span: 12, order: 3 }} md={{ span: 8, order: 3 }}>
            <Form.Item
              {...styleFormItem}
              label="Descripción Actividad"
              className="form__item form__item--labelAlign"
              name="inptFinancialActivityDescription"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La actividad económica es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 15,
                  message: "Debe tener al menos 15 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DESCRIPCIÓN" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 4 }} sm={{ span: 12, order: 4 }} md={{ span: 8, order: 4 }}>
            <Form.Item
              {...styleFormItem}
              label="Ingreso Mensual"
              className="form__item form__item--labelAlign"
              name="inptFinancialMonthlyIncome"
              required
              rules={[
                { required: true, message: "El ingreso mensual es obligatorio" },
                { pattern: /^\d+(\.\d{1,2})?$/, message: "Solo números con máximo 2 decimales" },
              ]}
            >
              <InputNumber
                className="w-100"
                size="small"
                suffix={"BS"}
                min={0}
                step={0.001}
                precision={2}
                controls={false}
              />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 5 }} sm={{ span: 12, order: 5 }} md={{ span: 8, order: 5 }}>
            <Form.Item
              {...styleFormItem}
              label="Lugar Trabajo"
              className="form__item form__item--labelAlign"
              name="inptFinancialWorkPlace"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El lugar de trabajo es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 15,
                  message: "Debe tener al menos 15 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL LUGAR DE TRABAJO" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 6 }} sm={{ span: 12, order: 6 }} md={{ span: 8, order: 6 }}>
            <Form.Item
              {...styleFormItem}
              label="Dirección Trabajo"
              className="form__item form__item--labelAlign"
              name="inptFinancialWorkAddress"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La dirección de trabajo es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 15,
                  message: "Debe tener al menos 15 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DIRECCIÓN DE TRABAJO" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 7 }} sm={{ span: 12, order: 7 }} md={{ span: 8, order: 7 }}>
            <Form.Item
              {...styleFormItem}
              label="Teléfono Trabajo"
              className="form__item form__item--labelAlign"
              name="inptFinancialWorkPhone"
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
          <Col xs={{ span: 24, order: 8 }} sm={{ span: 12, order: 8 }} md={{ span: 8, order: 8 }}>
            <Form.Item
              {...styleFormItem}
              label="Cargo Trabajo"
              className="form__item form__item--labelAlign"
              name="inptFinancialJobTitle"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El cargo es obligatorio" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 5,
                  message: "Debe tener al menos 5 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL CARGO" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 9 }} sm={{ span: 12, order: 9 }} md={{ span: 8, order: 9 }}>
            <Form.Item
              {...styleFormItem}
              label="Fecha Ingreso"
              className="form__item form__item--labelAlign"
              name="ipntFinancialStartDate"
              required
              rules={[{ required: true, message: "La fecha de ingreso es obligatoria" }]}
            >
              <DatePicker placeholder="SELECCIONAR FECHA" size="small" className="w-100 form__item--datepicker" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 10 }} sm={{ span: 12, order: 10 }} md={{ span: 8, order: 10 }}>
            <Form.Item
              {...styleFormItem}
              label="Empresa"
              className="form__item form__item--labelAlign"
              name="inptFinancialCompany"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "La empresa es obligatoria" },
                {
                  pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/,
                  message: "Solo se permiten letras",
                },
                {
                  min: 5,
                  message: "Debe tener al menos 5 caracteres",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NOMBRE DE LA EMPRESA" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 11 }} sm={{ span: 12, order: 11 }} md={{ span: 8, order: 11 }}>
            <Form.Item
              {...styleFormItem}
              label="NIT"
              className="form__item form__item--labelAlign"
              name="inptFinancialNit"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El número de NIT es obligatorio" },
                {
                  pattern: /^[0-9]+$/,
                  message: "Solo se permiten números",
                },
                {
                  min: 6,
                  message: "Debe tener al menos 8 números",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NIT" />
            </Form.Item>
          </Col>
          <Col xs={{ span: 24, order: 12 }} sm={{ span: 12, order: 12 }} md={{ span: 8, order: 12 }}>
            <Form.Item
              {...styleFormItem}
              label="CAEDEC"
              className="form__item form__item--labelAlign"
              name="inptFinancialCAEDEC"
              required
              normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
              rules={[
                { required: true, message: "El número de NIT es obligatorio" },
                {
                  pattern: /^[0-9]+$/,
                  message: "Solo se permiten números",
                },
                {
                  min: 4,
                  message: "Debe tener al menos 4 números",
                },
              ]}
            >
              <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL CAEDEC" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item name="inptFinancialAgency" hidden>
          <Input></Input>
        </Form.Item>
        <Form.Item name="ipntFinancialUser" hidden>
          <Input></Input>
        </Form.Item>
      </Form>
    </div>
  );
};
