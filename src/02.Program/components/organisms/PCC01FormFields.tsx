import { Col, Form, Input, Row, Select, Space } from "antd";
import { useEffect } from "react";
import { DocumentType, EstadoCivil, Validate } from "../../@types/catalogs.types";
import type { ComponentPropsPCC } from "./PCC01Modal";
import type { Catalogs } from "../../hooks/useGetCatalogs";

interface PCC01FormFieldsProps extends ComponentPropsPCC {
  catalogs: Catalogs;
}

export const PCC01FormFields = ({ catalogs, form }: PCC01FormFieldsProps) => {
  console.log(catalogs);
  const selectedDocumentType = Form.useWatch("inptPCCDocument", form);
  const selectedMaritalStatus = Form.useWatch("inptPCCMaritalStatus", form);
  const selectedCAEDEC = Form.useWatch("inptPCCCaedec", form);
  const selectedCAEDECAbreviatura = catalogs.categoriasCaedec.find((el) => el.codigo === selectedCAEDEC)?.abreviatura;

  const styleFormItem = {
    normal: {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 8 },
        md: { span: 8 },
        lg: { span: 8 },
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 16 },
        md: { span: 16 },
        lg: { span: 16 },
      },
    },
    custom: {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 4 },
        md: { span: 4 },
        lg: { span: 4 },
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 20 },
        md: { span: 20 },
        lg: { span: 20 },
      },
    },
  };

  useEffect(() => {
    if (selectedMaritalStatus) {
      form.setFieldValue("inptPCCMarriedLastName", undefined);
    }
  }, [selectedMaritalStatus]);
  return (
    <Row>
      <Col xs={{ span: 24, order: 1 }} sm={{ span: 12, order: 2 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Tipo Persona"
          className="form__item form__item--smtxtleft"
          name="inptPCCCustomerType"
          required
          rules={[{ required: true, message: "El tipo de persona es obligatorio" }]}
        >
          <Select
            size="small"
            placeholder="SELECCIONE EL TIPO DE PERSONA"
            options={catalogs.tiposPersona.map((el) => ({ label: el.descripcion, value: el.codigo }))}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 2 }} sm={{ span: 12, order: 4 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Tipo Documento"
          className="form__item form__item--smtxtleft"
          name="inptPCCDocument"
          required
          rules={[{ required: true, message: "El tipo de documento es obligatorio" }]}
        >
          <Select
            size="small"
            placeholder="SELECCIONE EL TIPO DE DOCUMENTO"
            options={catalogs.tipoDocumento.map((el) => ({ label: el.descripcion, value: el.codigo }))}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 3 }} sm={{ span: 12, order: 6 }}>
        {![DocumentType.NIT, DocumentType.Extranjero].includes(selectedDocumentType) && (
          <Form.Item
            {...styleFormItem.normal}
            label="Nro. Documento"
            required
            className="form__item form__item--smtxtleft"
          >
            <Space.Compact size="small" className="w-100">
              <Form.Item
                name="inptPCCDocumentNumber"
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
                      ? Number(catalogs?.validadores?.[Validate.Documento]?.[0]?.abreviatura ?? 0)
                      : 5
                  }
                  maxLength={
                    selectedDocumentType === DocumentType.CI
                      ? Number(catalogs?.validadores?.[Validate.Documento]?.[1]?.abreviatura ?? 0)
                      : 20
                  }
                  onKeyDown={(e) => {
                    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                    if (!/^[0-9]$/.test(e.key) && !allowed.includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  style={{ maxHeight: "19.59px" }}
                />
              </Form.Item>
              <Form.Item
                name="inptPCCComplement"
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
                  style={{ maxHeight: "19.59px" }}
                />
              </Form.Item>
              <Form.Item
                name="inptPCCExtent"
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
                  style={{ maxHeight: "19.59px" }}
                />
              </Form.Item>
            </Space.Compact>
          </Form.Item>
        )}
        {[DocumentType.NIT, DocumentType.Extranjero].includes(selectedDocumentType) && (
          <Form.Item
            {...styleFormItem.normal}
            name="inptPCCDocumentNumber"
            label="Nro. Documento"
            rules={[
              { required: true, message: "El número de documento es obligatorio" },
              { pattern: /^[0-9]+$/, message: "Solo números" },
            ]}
          >
            {selectedDocumentType === DocumentType.Extranjero && (
              <Space.Compact className="w-100 form__compact">
                <Space.Addon style={{ maxHeight: "19.59px" }}>E-</Space.Addon>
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
                  style={{ maxHeight: "19.59px" }}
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
      <Col xs={{ span: 24, order: 4 }} sm={{ span: 12, order: 1 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Nombres"
          className="form__item form__item--smtxtleft"
          normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          required
          name="inptPCCName"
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
      <Col xs={{ span: 24, order: 5 }} sm={{ span: 12, order: 3 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Apellido Paterno"
          className="form__item form__item--smtxtleft"
          name="inptPCCFirstLastName"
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
      <Col xs={{ span: 24, order: 6 }} sm={{ span: 12, order: 5 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Apellido Materno"
          className="form__item form__item--smtxtleft"
          name="inptPCCSecondLastName"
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
      <Col xs={{ span: 24, order: 7 }} sm={{ span: 12, order: 7 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Estado Civil"
          className="form__item form__item--smtxtleft"
          name="inptPCCMaritalStatus"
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
      <Col xs={{ span: 24, order: 8 }} sm={{ span: 12, order: 8 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Apellido Casada"
          className="form__item form__item--smtxtleft"
          name="inptPCCMarriedLastName"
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
          <Input
            readOnly={![EstadoCivil.Casado, EstadoCivil.Viudo].includes(selectedMaritalStatus)}
            autoComplete="off"
            maxLength={50}
            size="small"
            placeholder="INGRESE EL APELLIDO DE CASADA"
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 9 }} sm={{ span: 24, order: 9 }}>
        <Form.Item
          {...styleFormItem.custom}
          label="Categoría CAEDEC"
          className="form__item form__item--smtxtleft"
          name="inptPCCCaedec"
          required
        >
          <Select
            size="small"
            style={{ maxHeight: "19.59px" }}
            placeholder="SELECCIONE LA CATEGORIA CORRESPONDIENTE"
            showSearch={{
              filterOption: (input, option) => {
                const children = option?.label?.toString().toLocaleUpperCase() || "";
                return children.includes(input.toLocaleUpperCase());
              },
            }}
            options={catalogs.categoriasCaedec.map((el) => ({
              label: `${el.codigo} - ${el.descripcion}`,
              value: el.codigo,
            }))}
            onChange={() => {
              form.setFieldValue("inptPCCActivity", undefined);
            }}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 10 }} sm={{ span: 24, order: 10 }}>
        <Form.Item
          {...styleFormItem.custom}
          label="Actividad Económica"
          className="form__item form__item--smtxtleft"
          name="inptPCCActivity"
          required
        >
          <Select
            size="small"
            open={selectedCAEDEC === undefined ? false : undefined}
            placeholder="SELECCIONE LA ACTIVIDAD ECONÓMICA CORRESPONDIENTE"
            showSearch={{
              filterOption: (input, option) => {
                const children = option?.label?.toString().toLocaleUpperCase() || "";
                return children.includes(input.toLocaleUpperCase());
              },
            }}
            options={catalogs.actividadesEconomicas
              .filter((el) => el.categoria === selectedCAEDECAbreviatura)
              .map((el) => ({
                label: `${el.codigo} - ${el.descripcion}`,
                value: el.codigo,
              }))}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 11 }} sm={{ span: 12, order: 11 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Teléfono"
          className="form__item form__item--smtxtleft"
          name="inptPCCPhone"
          required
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
      <Col xs={{ span: 24, order: 12 }} sm={{ span: 12, order: 12 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Dirección"
          className="form__item form__item--smtxtleft"
          name="inptPCCAddress"
          required
          normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          rules={[
            { required: true, message: "La dirección es obligatoria" },
            {
              pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ0-9\#\°\s]+$/,
              message: "Solo se permiten letras",
            },
            {
              min: 5,
              message: "Debe tener al menos 5 caracteres",
            },
          ]}
        >
          <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DIRECCIÓN DEL DOMICILIO" />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 13 }} sm={{ span: 12, order: 13 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Zona"
          className="form__item form__item--smtxtleft"
          name="inptPCCZone"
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
      <Col xs={{ span: 24, order: 14 }} sm={{ span: 12, order: 14 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Ciudad"
          className="form__item form__item--smtxtleft"
          name="inptPCCCity"
        >
          <Select
            size="small"
            placeholder="SELECCIONE LA CIUDAD"
            style={{ maxHeight: "19.59px" }}
            options={catalogs.ciudades.map((el) => ({ label: el.descripcion, value: el.descripcion }))}
            showSearch={{
              filterOption: (input, option) => {
                const children = option?.label?.toString().toLocaleUpperCase() || "";
                return children.includes(input.toLocaleUpperCase());
              },
            }}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 17 }} sm={{ span: 12, order: 17 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Profesión"
          className="form__item form__item--smtxtleft"
          name="inptPCCProfession"
          rules={[{ required: true, message: "La profesión es obligatoria" }]}
        >
          <Select
            size="small"
            placeholder="SELECCIONE LA PROFESIÓN"
            style={{ maxHeight: "19.59px" }}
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
      <Col xs={{ span: 24, order: 15 }} sm={{ span: 12, order: 15 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Nacionalidad"
          className="form__item form__item--smtxtleft"
          name="inptPCCNationality"
          rules={[{ required: true, message: "La nacionalidad es obligatoria" }]}
        >
          <Select
            size="small"
            placeholder="SELECCIONE LA NACIONALIDAD"
            style={{ maxHeight: "19.59px" }}
            options={catalogs.nacionalidades.map((el) => ({ label: el.descripcion, value: el.descripcion }))}
            showSearch={{
              filterOption: (input, option) => {
                const children = option?.label?.toString().toLocaleUpperCase() || "";
                return children.includes(input.toLocaleUpperCase());
              },
            }}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 16 }} sm={{ span: 12, order: 16 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Residencia"
          className="form__item form__item--smtxtleft"
          name="inptPCCResidence"
          rules={[{ required: true, message: "La residencia es obligatoria" }]}
        >
          <Select
            size="small"
            placeholder="SELECCIONE LA RESIDENCIA"
            style={{ maxHeight: "19.59px" }}
            options={catalogs.residencias.map((el) => ({ label: el.descripcion, value: el.descripcion }))}
            showSearch={{
              filterOption: (input, option) => {
                const children = option?.label?.toString().toLocaleUpperCase() || "";
                return children.includes(input.toLocaleUpperCase());
              },
            }}
          />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 18 }} sm={{ span: 12, order: 18 }}>
        <Form.Item
          {...styleFormItem.normal}
          label="Empresa"
          className="form__item form__item--smtxtleft"
          name="inptPCCCompany"
          required
          normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          rules={[
            { required: true, message: "La empresa es obligatoria" },
            {
              pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ0\s]+$/,
              message: "Solo se permiten letras",
            },
            {
              min: 5,
              message: "Debe tener al menos 5 caracteres",
            },
          ]}
        >
          <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DIRECCIÓN DEL DOMICILIO" />
        </Form.Item>
      </Col>
      <Col xs={{ span: 24, order: 19 }} sm={{ span: 24, order: 19 }}>
        <Form.Item
          {...styleFormItem.custom}
          label="Dirección Empresa"
          className="form__item form__item--smtxtleft"
          name="inptPCCAddressCompany"
          required
          normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
          rules={[
            { required: true, message: "La dirección es obligatoria" },
            {
              pattern: /^[A-Za-zÁÉÍÓÚÑáéíóúñ0-9\#\°\s]+$/,
              message: "Solo se permiten letras",
            },
            {
              min: 5,
              message: "Debe tener al menos 5 caracteres",
            },
          ]}
        >
          <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE LA DIRECCIÓN DEL DOMICILIO" />
        </Form.Item>
      </Col>
    </Row>
  );
};
