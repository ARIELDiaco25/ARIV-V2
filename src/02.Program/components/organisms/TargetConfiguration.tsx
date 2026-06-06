import { mdiBank, mdiShieldCheck } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Button, Col, Flex, Form, Input, Row, Select, type FormInstance } from "antd";
import type { Concepts } from "../../interfaces/data";
import type { RegisterTransactionFormValues } from "../../interfaces/forms.type";
import { useEffect } from "react";

export interface TargetConfigurationConcepts {
  targetBank: Concepts[];
  camera: Concepts[];
  product: Concepts[];
}

interface TargetConfigurationProps {
  form: FormInstance<RegisterTransactionFormValues>;
  concepts: TargetConfigurationConcepts;
  onAuthorization: () => void;
}

export const TargetConfiguration = ({ concepts, form, onAuthorization }: TargetConfigurationProps) => {
  const productValue = Form.useWatch("inptProduct", form);
  const cameraValue = Form.useWatch("inptCamera", form);
  const styleFormatItem = {
    targetBank: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    targetAccount: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    targetAccountType: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    targetCamera: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 24 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    destinationAccountName: {
      labelCol: {
        sm: { span: 6 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 17 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
    destinationDocumentNumber: {
      labelCol: {
        sm: { span: 8 },
        md: { span: 24 },
        lg: { span: 8 },
        xl: { span: 8 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 24 },
        lg: { span: 16 },
        xl: { span: 16 },
      },
    },
  };

  useEffect(() => {
    if (productValue) {
      form.setFieldValue("inptTargetAccountType", productValue);
    } else {
      form.setFieldValue("inptTargetAccountType", undefined);
    }
  }, [productValue]);

  useEffect(() => {
    if (cameraValue) {
      form.setFieldValue("inptTargetCamera", cameraValue);
    } else {
      form.setFieldValue("inptTargetCamera", undefined);
    }
  }, [cameraValue]);

  return (
    <>
      <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
        <Col className="col-divider divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Flex justify="center" align="center" gap={7}>
            <Icon path={mdiBank} size={1} color="#ff9d1b" />
            <span>Configuración de Destino</span>
            <div className="divider"></div>

            <Button
              size="small"
              className="rnv_btp_dft"
              icon={<Icon path={mdiShieldCheck} size={1} />}
              children="Solicitar Autorización"
              onClick={onAuthorization}
            />
          </Flex>
        </Col>
        <Col className="col-divider items" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Row gutter={{ xs: 12, sm: 12, md: 12 }}>
            <Col
              xs={{ span: 24, order: 1 }}
              sm={{ span: 24, order: 1 }}
              md={{ span: 8, order: 1 }}
              lg={{ span: 8, order: 1 }}
              xl={{ span: 8, order: 1 }}
            >
              <Form.Item
                {...styleFormatItem.targetBank}
                label="Banco Destino"
                className="form__item"
                name="inptTargetBank"
                required
                rules={[{ required: true, message: "El banco destino es obligatorio" }]}
              >
                <Select
                  size="small"
                  placeholder="SELECCIONE EL BANCO DESTINO"
                  options={concepts.targetBank.map((el) => ({ label: el.descripcion, value: el.codigo }))}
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
              sm={{ span: 24, order: 4 }}
              md={{ span: 8, order: 4 }}
              lg={{ span: 8, order: 4 }}
              xl={{ span: 8, order: 4 }}
            >
              <Form.Item
                {...styleFormatItem.targetAccount}
                label="Cuenta Destino"
                className="form__item"
                name="inptTargetAccount"
                required
                rules={[
                  { required: true, message: "El número de teléfono es obligatorio" },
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
                <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NÚMERO DE CUENTA" />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 16, order: 5 }}
              sm={{ span: 16, order: 5 }}
              md={{ span: 8, order: 5 }}
              lg={{ span: 8, order: 5 }}
              xl={{ span: 8, order: 5 }}
            >
              <Form.Item
                {...styleFormatItem.destinationAccountName}
                label="Nombre Cuenta Destino"
                className="form__item"
                name="inptTargetAccountName"
                normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                required
                rules={[{ required: true, message: "El nombre del titular es obligatorio" }]}
              >
                <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NOMBRE DEL TITULAR" />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 8, order: 6 }}
              sm={{ span: 8, order: 6 }}
              md={{ span: 8, order: 6 }}
              lg={{ span: 8, order: 6 }}
              xl={{ span: 8, order: 6 }}
            >
              <Form.Item
                {...styleFormatItem.destinationDocumentNumber}
                label="C.I. Destino"
                className="form__item"
                name="inptTargetCI"
                required
                rules={[
                  { required: true, message: "El número de teléfono es obligatorio" },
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
                <Input autoComplete="off" maxLength={50} size="small" placeholder="INGRESE EL NÚMERO DE DOCUMENTO" />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 2 }}
              sm={{ span: 24, order: 2 }}
              md={{ span: 8, order: 2 }}
              lg={{ span: 8, order: 2 }}
              xl={{ span: 8, order: 2 }}
            >
              <Form.Item
                {...styleFormatItem.targetAccountType}
                label="Tipo Cuenta Destino"
                className="form__item"
                name="inptTargetAccountType"
              >
                <Select
                  size="small"
                  open={false}
                  options={concepts.product.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 3 }}
              sm={{ span: 24, order: 3 }}
              md={{ span: 8, order: 3 }}
              lg={{ span: 8, order: 3 }}
              xl={{ span: 8, order: 3 }}
            >
              <Form.Item
                {...styleFormatItem.targetCamera}
                label="Cámara Destino"
                className="form__item"
                name="inptTargetCamera"
              >
                <Select
                  size="small"
                  open={false}
                  options={concepts.camera.map((el) => ({ label: el.descripcion, value: el.codigo }))}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Col>
    </>
  );
};
