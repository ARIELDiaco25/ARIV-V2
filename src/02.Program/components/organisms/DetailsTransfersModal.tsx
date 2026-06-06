import { Col, Descriptions, Empty, Row, type DescriptionsProps } from "antd";
import type { Transfer } from "../../interfaces/data";
import dayjs from "dayjs";
import "./DetailsTransfers.scss";

interface DetailsTransfersModalProps {
  transfer: Transfer | null;
}

export const DetailsTransfersModal = ({ transfer }: DetailsTransfersModalProps) => {
  if (!transfer) {
    return <Empty description="No se seleccionó ninguna transferencia" />;
  }

  const items: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "N° Transacción",
      children: `${transfer.numeroTransaccion}`,
    },
    {
      key: "2",
      label: "Estado",
      children: `${transfer.estado}`,
    },
    {
      key: "3",
      label: "Fecha",
      children: dayjs(transfer.fecha).format("DD/MM/YYYY"),
    },
    {
      key: "4",
      label: "Trace Number",
      children: ``,
    },
    {
      key: "5",
      label: "Importe",
      children: `${transfer.importe.toFixed(2)}`,
    },
    {
      key: "6",
      label: "Banco Destino",
      children: `${transfer.bancoDestino}`,
    },
    {
      key: "7",
      label: "Glosa",
      children: `${transfer.glosa}`,
    },
  ];

  const items2: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "Cuenta Origen",
      children: `${transfer.cuentaOrigen}`,
    },
    {
      key: "2",
      label: "Nombre Usuario",
      children: `${transfer.nombreUsuario}`,
    },
  ];

  const items3: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "Cuenta Destino",
      children: `${transfer.cuentaDestino}`,
    },
    {
      key: "2",
      label: "Nombre Destino",
      children: `${transfer.nombreUsuario}`,
    },
  ];

  return (
    <>
      <Row>
        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          <div className="rnv_title">
            <span className="rnv_h3">DETALLE DE TRANSACCIÓN</span>
          </div>
          <div style={{ overflow: "hidden" }}>
            <Descriptions
              className="custom-descriptions custom-descriptions__details"
              size="small"
              items={items}
              bordered={true}
              column={{ xs: 1, sm: 2, md: 2, lg: 2, xl: 2 }} // ← responsive sin re-render
            />
          </div>
        </Col>
      </Row>
      <Row gutter={{ sm: 16 }}>
        <Col xs={24} sm={12} md={12} lg={12}>
          <div className="divider"></div>
          <div className="rnv_title">
            <span className="rnv_h3">INFORMACIÓN ORIGEN</span>
          </div>
          <Descriptions
            className="custom-descriptions custom-descriptions__one"
            size="small"
            items={items2}
            bordered={true}
            column={1}
          />
        </Col>
        <Col xs={24} sm={12} md={12} lg={12}>
          <div className="divider"></div>
          <div className="rnv_title">
            <span className="rnv_h3">INFORMACIÓN DESTINO</span>
          </div>
          <Descriptions
            className="custom-descriptions custom-descriptions__one"
            size="small"
            items={items3}
            bordered={true}
            column={1}
          />
        </Col>
      </Row>
    </>
  );
};
