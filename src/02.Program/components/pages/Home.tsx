import { Button, Card, Col, DatePicker, Grid, Row, Segmented, Table, Tag, type TableColumnsType } from "antd";
import { AppNavBar } from "../molecules/AppNavBar";
import { RnvBox } from "../../../01.dynasty/components/UI/templates";
import "./Home.scss";
import dayjs, { Dayjs } from "dayjs";
import { Icon } from "@mdi/react";
import { mdiCloseCircle, mdiEye, mdiFileSync, mdiPlayCircleOutline } from "@mdi/js";
import type { PagesViewType } from "../../@types/views.types";
import { ModalShell } from "../../contexts/ModalContext/ModalShell";
import { SearchTransactionModal } from "../organisms/SearchTransactionFields";
import { useSearchTransactionModal } from "../../hooks/useSearchTransactionModal";
import { MODAL_IDS, type ModalId } from "../../contexts/ModalContext/modalIds";
import { useModalContext } from "../../contexts/ModalContext/useModalContext";
import { useGetTransactions } from "../../hooks/useGetTransactions";
import { useContext, useEffect, useState } from "react";
import type { PendingTransaction, PendingTransactionDetail, Transfer } from "../../interfaces/data";
import "./Home.scss";
import { DetailsTransfersModal } from "../organisms/DetailsTransfersModal";
import { useDetailsTransfersModal } from "../../hooks/useDetailsTransfersModal";
import { RnvToast } from "../../../01.dynasty/components/UI/atoms";
import { RenuevoContext } from "../../../01.dynasty/context";
import { usePendingTransactions } from "../../hooks/usePendingTransactions";

const { RangePicker } = DatePicker;

const { useBreakpoint } = Grid;

interface HomeProps {
  view: PagesViewType;
  onChangeView: (view: PagesViewType) => void;
  onContinuePending: (detail: PendingTransactionDetail) => void;
  onViewLoading: (loading: boolean) => void;
}

type HomeFilter = 0 | 1 | 2 | 3 | "PENDING_RECOVERY";

export const Home = ({ onChangeView, onContinuePending, onViewLoading }: HomeProps) => {
  const { notf_cx, session } = useContext(RenuevoContext);
  const { openModal, closeModal, activeModal } = useModalContext();

  const today = dayjs();
  const sixMonthsAgo = today.subtract(1, "week");
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs]>([dayjs(sixMonthsAgo), dayjs()]);
  const [start, end] = dateRange;
  const [statusTransfer, setStatusTransfer] = useState<HomeFilter>(0);
  const [selectedTransfer, setSelectedTransfer] = useState<Transfer | null>(null);
  const isPendingRecovery = statusTransfer === "PENDING_RECOVERY";

  const { transactions, transactions_error, transactions_isFetching, transactions_isLoading, transactions_refetch } =
    useGetTransactions({
      fechaInicio: dayjs(start).format("YYYY-MM-DD"),
      fechaFin: dayjs(end).format("YYYY-MM-DD"),
      numeroTransaccion: null,
      cuentaOrigen: null,
      cuentaDestino: null,
      estado: null,
      teconPref: 0,
      teconComd: 0,
    });

  const {
    pendingTransactions,
    pendingTransactions_error,
    pendingTransactions_isFetching,
    pendingTransactions_isLoading,
    pendingTransactions_refetch,
    getPendingTransactionDetail,
    pendingTransactionDetail_isLoading,
  } = usePendingTransactions({
    estadoProceso: 1,
    _enabled: isPendingRecovery,
  });

  const screens = useBreakpoint();
  console.log(screens);
  const mainColumns: TableColumnsType<Transfer> = [
    {
      title: "Transacción",
      dataIndex: "numeroTransaccion",
      sorter: (a, b) => a.numeroTransaccion - b.numeroTransaccion,
    },
    {
      title: "Glosa",
      dataIndex: "glosa",
      sorter: (a, b) => a.glosa.localeCompare(b.glosa),
      render: (_, record) => {
        return <div className="transfersTable__glosa">{record.glosa}</div>;
      },
    },
    {
      title: "Cuenta",
      dataIndex: "cuentaOrigen",
      sorter: (a, b) => a.cuentaOrigen.localeCompare(b.cuentaOrigen),
    },
    {
      title: "Nombre",
      dataIndex: "nombreUsuario",
      sorter: (a, b) => a.nombreUsuario.localeCompare(b.nombreUsuario),
    },
    {
      title: "Entidad",
      dataIndex: "bancoOrigen",
      sorter: (a, b) => a.bancoOrigen.localeCompare(b.bancoOrigen),
    },
    {
      title: "Fecha",
      dataIndex: "fecha",
      sorter: (a, b) => a.fecha.localeCompare(b.fecha),
      render: (_, record) => {
        return (
          <Tag variant="outlined" color="magenta">
            {dayjs(record.fecha).format("DD/MM/YYYY")}
          </Tag>
        );
      },
    },
    {
      title: "Importe",
      dataIndex: "importe",
      sorter: (a, b) => a.importe - b.importe,
      render: (_, record) => {
        return <div>{record.importe.toFixed(2)}</div>;
      },
    },
    {
      title: "Acciones",
      render: (_, record) => {
        return (
          <Button
            size="small"
            className="rnv_btt_dft"
            icon={<Icon path={mdiEye} size={1} />}
            onClick={() => {
              setSelectedTransfer(record);
              handleOpenModal(MODAL_IDS.DETAILS);
            }}
          />
        );
      },
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    if (statusTransfer === "PENDING_RECOVERY") return true;

    if (statusTransfer === 0) {
      return transaction.estado === 100;
    }

    if (statusTransfer === 1) {
      return [104].includes(transaction.estado);
    }

    if (statusTransfer === 2) {
      return [100, 101, 102, 110].includes(transaction.estado);
    }

    if (statusTransfer === 3) {
      return [105, 106, 107, 109].includes(transaction.estado);
    }

    return true;
  });

  const handleList = () => {
    if (isPendingRecovery) {
      pendingTransactions_refetch();
      return;
    }

    transactions_refetch();
  };

  const pendingColumns: TableColumnsType<PendingTransaction> = [
    {
      title: "ID",
      dataIndex: "obaTranPendCodiIden",
      sorter: (a, b) => a.obaTranPendCodiIden - b.obaTranPendCodiIden,
    },
    {
      title: "Cuenta Origen",
      dataIndex: "cuentaOrigen",
      sorter: (a, b) => a.cuentaOrigen.localeCompare(b.cuentaOrigen),
    },
    {
      title: "Cuenta Destino",
      dataIndex: "cuentaDestino",
      sorter: (a, b) => a.cuentaDestino.localeCompare(b.cuentaDestino),
    },
    {
      title: "Importe",
      dataIndex: "importe",
      sorter: (a, b) => a.importe - b.importe,
      render: (_, record) => <div>{Number(record.importe ?? 0).toFixed(2)}</div>,
    },
    {
      title: "Trace",
      dataIndex: "traceNumber",
      render: (_, record) => record.traceNumber ?? "-----",
    },
    {
      title: "Acciones",
      render: (_, record) => (
        <Button
          size="small"
          className="rnv_btt_dft"
          icon={<Icon path={mdiPlayCircleOutline} size={1} />}
          onClick={async () => {
            const detail = await getPendingTransactionDetail({
              obaTranPendCodiIden: record.obaTranPendCodiIden,
            });
            onContinuePending(detail);
          }}
        />
      ),
    },
  ];

  const { form: searchTransactionForm, ...searchTransactionModalConfiguration } = useSearchTransactionModal({
    type: activeModal as ModalId,
    closeModal: closeModal,
  });

  const { ...detailsTransferModal } = useDetailsTransfersModal({
    type: activeModal as ModalId,
    closeModal: closeModal,
  });

  const handleOpenModal = (id: ModalId) => {
    openModal(id);
  };

  useEffect(() => {
    if (transactions_error || pendingTransactions_error) {
      RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_inte",
        rnv_notificationIcon: <Icon path={mdiCloseCircle} size={0.8} />,
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationTitle: "¡ ERROR DE SERVIDOR !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ERROR EN LOS SERVICIOS, CONTACTAR CON SOPORTE TÉCNICO`,
        rnv_notificationTime: 5,
      });
    }
  }, [transactions_error, pendingTransactions_error]);

  useEffect(() => {
    onViewLoading(
      transactions_isLoading ||
        transactions_isFetching ||
        pendingTransactions_isLoading ||
        pendingTransactions_isFetching ||
        pendingTransactionDetail_isLoading,
    );
  }, [
    transactions_isLoading,
    transactions_isFetching,
    pendingTransactions_isLoading,
    pendingTransactions_isFetching,
    pendingTransactionDetail_isLoading,
    onViewLoading,
  ]);

  return (
    <>
      <AppNavBar onChangeView={onChangeView} />
      <div className="divider"></div>
      <RnvBox>
        <Card
          size="small"
          variant="borderless"
          className="w-100 home-card"
          title={
            <Row>
              <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12} className="title-container title-container__one">
                <h6>Rango por Fechas: </h6>
                <RangePicker
                  size="small"
                  className="custom-datepicker"
                  allowClear={false}
                  defaultValue={[start, end]}
                  format="DD/MM/YYYY"
                  onChange={(dates) => {
                    if (dates && Array.isArray(dates)) {
                      setDateRange(dates as [Dayjs, Dayjs]);
                    }
                  }}
                />
              </Col>
              <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12} className="title-container title-container__two">
                <Segmented
                  size="small"
                  className="custom-segmented"
                  options={
                    [
                    { label: "Todos", value: 0 },
                    { label: "Aceptadas", value: 1 },
                    { label: "En proceso", value: 2 },
                    { label: "Rechazadas", value: 3 },
                    { label: "Sin autorización", value: "PENDING_RECOVERY" },
                    ] as { label: string; value: HomeFilter }[]
                  }
                  onChange={(value) => setStatusTransfer(value as HomeFilter)}
                />
                <Button
                  className="rnv_btp_dft"
                  size="small"
                  icon={<Icon path={mdiFileSync} size={1} />}
                  children="Listar"
                  onClick={handleList}
                />
              </Col>
            </Row>
          }
        >
          {isPendingRecovery ? (
            <Table<PendingTransaction>
              size="small"
              rowKey="obaTranPendCodiIden"
              columns={pendingColumns}
              dataSource={pendingTransactions.length > 0 ? pendingTransactions : []}
            />
          ) : (
            <Table<Transfer>
              size="small"
              rowKey="numeroTransaccion"
              columns={mainColumns}
              dataSource={filteredTransactions.length > 0 ? filteredTransactions : []}
            />
          )}
        </Card>
        <ModalShell config={searchTransactionModalConfiguration}>
          <SearchTransactionModal form={searchTransactionForm} />
        </ModalShell>
        <ModalShell config={detailsTransferModal}>
          <DetailsTransfersModal transfer={selectedTransfer} />
        </ModalShell>
      </RnvBox>
    </>
  );
};
