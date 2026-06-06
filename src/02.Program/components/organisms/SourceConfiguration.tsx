import { mdiAccount, mdiBank, mdiMagnify } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Button, Col, Flex, Form, Input, InputNumber, Row, Select, Space } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useModalContext } from "../../contexts/ModalContext/useModalContext";
import { MODAL_IDS, type ModalId } from "../../contexts/ModalContext/modalIds";
import type { Concepts } from "../../interfaces/data";

export interface SourceConfigurationConcepts {
  currency: Concepts[];
}

interface SourceConfigurationProps {
  concepts: SourceConfigurationConcepts;
  onEvaluatePCC: () => void;
  requirePCC: boolean;
}

export const SourceConfiguration = ({ concepts, onEvaluatePCC, requirePCC }: SourceConfigurationProps) => {
  const { openModal } = useModalContext();
  const styleFormItem = {
    account: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
    amount: {
      labelCol: {
        sm: { span: 8 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 16 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
    enchangeRate: {
      labelCol: {
        sm: { span: 9 },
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
    sourceFound: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
    targetFound: {
      labelCol: {
        sm: { span: 4 },
        md: { span: 24 },
        lg: { span: 6 },
        xl: { span: 6 },
      },
      wrapperCol: {
        sm: { span: 20 },
        md: { span: 24 },
        lg: { span: 18 },
        xl: { span: 18 },
      },
    },
  };

  const handleOpenModal = (id: ModalId) => {
    openModal(id);
  };

  return (
    <>
      <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
        <Col className="col-divider divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Flex justify="center" align="center" gap={7}>
            <Icon path={mdiBank} size={1} color="#ff9d1b" />
            <span>Configuración de Origen</span>
            <div className="divider"></div>
            {requirePCC && (
              <Button
                size="small"
                className="rnv_btp_dft"
                icon={<Icon path={mdiAccount} size={1} />}
                children="Formulario PCC-01"
                onClick={() => handleOpenModal(MODAL_IDS.PCC01)}
              />
            )}
          </Flex>
        </Col>
        <Col className="col-divider items" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Row gutter={[{ md: 12 }, { md: 12 }]}>
            <Col
              xs={{ span: 24, order: 1 }}
              sm={{ span: 24, order: 1 }}
              md={{ span: 12, order: 1 }}
              lg={{ span: 8, order: 1 }}
            >
              <Form.Item
                {...styleFormItem.account}
                label="Cuenta Débito"
                className="form__item form__item--accountDebit"
                name="inptSourceAccount"
                required
              >
                <Space.Compact size="small" className="w-100">
                  <Form.Item
                    noStyle
                    name="inptSourceAccount"
                    rules={[{ required: true, message: "La cuenta de débito es obligatoria" }]}
                  >
                    <Input size="small" style={{ textAlign: "center" }} readOnly />
                  </Form.Item>
                  <Button
                    size="small"
                    className="rnv_btp_dft"
                    icon={<Icon path={mdiMagnify} size={1}></Icon>}
                    onClick={() => openModal(MODAL_IDS.DEBIT_ACCOUNT)}
                  />
                </Space.Compact>
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 2 }}
              sm={{ span: 12, order: 2 }}
              md={{ span: 6, order: 2 }}
              lg={{ span: 8, order: 2 }}
            >
              <Form.Item {...styleFormItem.amount} label="Importe" className="form__item" required>
                <Space.Compact size="small" className="w-100">
                  <Form.Item
                    noStyle
                    name="inptSourceAmount"
                    rules={[{ required: true, message: "El importe es obligatorio" }]}
                  >
                    <InputNumber
                      placeholder="10000.00"
                      style={{ maxHeight: "19.59px" }}
                      className="w-70 form__item--inptNumber"
                      size="small"
                      min={0}
                      step={0.001}
                      precision={2}
                      controls={false}
                    />
                  </Form.Item>
                  <Form.Item
                    noStyle
                    name="inptSourceCurrency"
                    rules={[{ required: true, message: "El tipo de moneda es obligatorio" }]}
                  >
                    <Select
                      size="small"
                      style={{ maxHeight: "19.59px" }}
                      className="w-30"
                      placeholder="BS"
                      options={(concepts.currency ?? []).map((el) => ({ label: el.abreviatura, value: el.codigo }))}
                    />
                  </Form.Item>
                </Space.Compact>
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 3 }}
              sm={{ span: 12, order: 3 }}
              md={{ span: 6, order: 3 }}
              lg={{ span: 8, order: 3 }}
            >
              <Form.Item
                {...styleFormItem.enchangeRate}
                label="Tipo de Cambio"
                className="form__item"
                name="inptSourceExchange"
              >
                <Input size="small" readOnly style={{ textAlign: "center" }} />
              </Form.Item>
            </Col>
          </Row>
          <Row
            gutter={[
              { sm: 0, md: 12 }, // horizontal
              { sm: 8, md: 0 }, // vertical ✅
            ]}
          >
            <Col
              xs={{ span: 24, order: 2 }}
              sm={{ span: 24, order: 2 }}
              md={{ span: 8, order: 2 }}
              lg={{ span: 8, order: 2 }}
            >
              <Form.Item
                {...styleFormItem.sourceFound}
                label="Origen de Fondos"
                className="form__item"
                name="inptSourceOriginFounds"
                normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                required
                rules={[{ required: true, message: "El origen de fondos es obligatorio" }]}
              >
                <TextArea
                  size="small"
                  rows={3}
                  maxLength={250}
                  style={{ resize: "none" }}
                  placeholder="INGRESA EL ORIGEN DE LOS FONDOS"
                />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 3 }}
              sm={{ span: 24, order: 3 }}
              md={{ span: 8, order: 3 }}
              lg={{ span: 8, order: 3 }}
            >
              <Form.Item
                {...styleFormItem.targetFound}
                label="Destino de Fondos"
                className="form__item"
                name="inptSourceDestinationFounds"
                normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                required
                rules={[{ required: true, message: "El destino de fondos es obligatorio" }]}
              >
                <TextArea
                  size="small"
                  rows={3}
                  maxLength={250}
                  style={{ resize: "none" }}
                  onBlur={onEvaluatePCC}
                  placeholder="INGRESA EL DESTINO DE LOS FONDOS"
                />
              </Form.Item>
            </Col>
            <Col
              xs={{ span: 24, order: 1 }}
              sm={{ span: 24, order: 1 }}
              md={{ span: 8, order: 1 }}
              lg={{ span: 8, order: 1 }}
            >
              <Form.Item
                {...styleFormItem.targetFound}
                label="Glosa"
                className="form__item"
                name="inptSourceDescription"
                normalize={(value) => (typeof value === "string" ? value.toUpperCase() : value)}
                required
                rules={[{ required: true, message: "La glosa es obligatoria" }]}
              >
                <TextArea size="small" rows={3} style={{ resize: "none" }} placeholder="INGRESA LA DESCRIPCIÓN" />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Col>
    </>
  );
};
