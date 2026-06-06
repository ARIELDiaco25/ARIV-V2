import { Button, Col, Descriptions, Flex, Row, Tag, type DescriptionsProps } from "antd";
import { mdiFileDocumentOutline, mdiListBox, mdiReload, mdiSend } from "@mdi/js";
import { Icon } from "@mdi/react";
import type { StatusTransactionData } from "../../interfaces/data";

interface TransactionStatusProps {
  sendACH: boolean;
  status: StatusTransactionData | null;
  canPrintACH?: boolean;
  onSendACH: () => void;
  onRefreshStatusACH: () => void;
  onPrintACH?: () => void;
}

export const ACH_STATUS_MAP: Record<number, { label: string; color: string; desc: string }> = {
  0: { label: "INICIAL", color: "default", desc: "Estado inicial de la transacción" },

  100: { label: "CREADA", color: "blue", desc: "Orden creada sin autorización" },
  101: { label: "AUTORIZADA", color: "blue", desc: "Orden autorizada no enviada" },
  102: { label: "CONFIRMADA", color: "blue", desc: "Orden recibida por la cámara" },
  103: { label: "ACEPTADA", color: "cyan", desc: "Orden aprobada por destinatario" },

  104: { label: "PROCESADA", color: "green", desc: "Orden debitada o procesada correctamente" },

  105: { label: "RECHAZADA", color: "red", desc: "Orden rechazada por destinatario" },
  106: { label: "RECHAZADA", color: "red", desc: "Transacción rechazada (D10, D11, etc)" },
  107: { label: "RECHAZADA", color: "red", desc: "Orden despignorada por rechazo" },
  108: { label: "ERROR", color: "orange", desc: "Respuesta desconocida" },
  109: { label: "RECHAZADA", color: "red", desc: "Rechazo 5A / Mensaje 1B" },

  110: { label: "ENVIADA", color: "blue", desc: "Solicitud enviada a TESABIZ / cliente" },

  200: { label: "RECIBIDA", color: "blue", desc: "Solicitud entrante de una EF" },
  201: { label: "EN PROCESO", color: "blue", desc: "Solicitud de abono" },
  202: { label: "ACEPTADA", color: "green", desc: "Solicitud abono aceptada" },
  203: { label: "EN COLA", color: "blue", desc: "Solicitud en cola" },
  204: { label: "PROCESADA", color: "green", desc: "Solicitud de abono procesada" },
  208: { label: "RECHAZADA", color: "red", desc: "Solicitud de abono rechazada" },
  209: { label: "RECHAZADA", color: "red", desc: "Proceso rechazado 5A" },
};

export const TransactionStatus = ({
  sendACH,
  onSendACH,
  status,
  canPrintACH = false,
  onRefreshStatusACH,
  onPrintACH,
}: TransactionStatusProps) => {
  const value = Number(status?.estadoActual ?? 0);
  const hasACHTrace = Boolean(status?.traceNumber);

  const estado = ACH_STATUS_MAP[value] ?? {
    label: "DESCONOCIDO",
    color: "default",
    desc: "Estado no identificado",
  };

  const items: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "Estado Actual",
      children: <Tag color={estado.color}>{estado.label}</Tag>,
      labelStyle: { width: 140 },
      contentStyle: { width: 295 },
    },
    {
      key: "2",
      label: "Trace Number",
      children: status?.traceNumber ?? "-----",
      labelStyle: { width: 140 },
      contentStyle: { width: 295 },
    },
    {
      key: "3",
      label: "N° Transacción",
      children: status?.numeroTransaccion ?? "-----",
      labelStyle: { width: 140 },
      contentStyle: { width: 295 },
    },
    {
      key: "4",
      label: "Estado ACH",
      children: status?.estadoACH ?? "-----",
      labelStyle: { width: 140 },
      contentStyle: { width: 295 },
    },
    {
      key: "5",
      span: 2,
      label: "Descripción",
      children: estado.desc,
      labelStyle: { width: 140 },
    },
  ];

  return (
    <>
      <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
        <Col className="col-divider divider" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Flex justify="center" align="center" gap={7}>
            <Icon path={mdiListBox} size={1} color="#ff9d1b" />
            <span>Seguimiento de ACH</span>
            <div className="divider"></div>
            {sendACH && (
              <>
                {!hasACHTrace && (
                  <Button
                    size="small"
                    className="rnv_btp_dft"
                    icon={<Icon path={mdiSend} size={1} />}
                    children="Enviar ACH"
                    onClick={onSendACH}
                  />
                )}
                {hasACHTrace && (
                  <>
                    <Button
                      size="small"
                      className="rnv_btp_dft"
                      icon={<Icon path={mdiReload} size={1} />}
                      children="Consultar Actualizar ACH"
                      onClick={onRefreshStatusACH}
                    />
                    {canPrintACH && (
                      <Button
                        size="small"
                        className="rnv_btp_dft"
                        icon={<Icon path={mdiFileDocumentOutline} size={1} />}
                        children="Reimprimir ACH"
                        onClick={onPrintACH}
                      />
                    )}
                  </>
                )}
              </>
            )}
          </Flex>
        </Col>
        <Col className="col-divider items" xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <Row>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <Descriptions
                className="custom-descriptions"
                size="small"
                items={items}
                bordered={true}
                column={{ xs: 1, sm: 1, md: 3, lg: 3, xl: 3 }}
              />
            </Col>
          </Row>
        </Col>
      </Col>
    </>
  );
};
