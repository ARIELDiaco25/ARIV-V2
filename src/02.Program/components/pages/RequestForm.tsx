import { Button, Card, Col, Form, Grid, Row } from "antd";
import { RnvBox } from "../../../01.dynasty/components/UI/templates";
import { Icon } from "@mdi/react";
import { mdiAlert, mdiCheckCircle, mdiClose, mdiPlus } from "@mdi/js";
import "./RequestForm.scss";
import { TransactionType, type TransactionConcepts } from "../organisms/TransactionType";
import { SourceConfiguration, type SourceConfigurationConcepts } from "../organisms/SourceConfiguration";
import { TargetConfiguration, type TargetConfigurationConcepts } from "../organisms/TargetConfiguration";
import { PagesView, type PagesViewType } from "../../@types/views.types";
import type { PCC01FormValues, RegisterTransactionFormValues } from "../../interfaces/forms.type";
import { ModalShell } from "../../contexts/ModalContext/ModalShell";
import { DebitAccountFields } from "../organisms/DebitAccountFields";
import { MODAL_IDS, type ModalId } from "../../contexts/ModalContext/modalIds";
import { useModalContext } from "../../contexts/ModalContext/useModalContext";
import { useDebitAccountModal } from "../../hooks/useDebitAccountModal";
import { AuthorizationFields } from "../organisms/AuthorizationFields";
import { useAuthorizationModal } from "../../hooks/useAuthorizationModal";
import { RnvToast } from "../../../01.dynasty/components/UI/atoms";
import { useContext, useEffect, useRef, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { type PendingTransactionDetail, type SavingAccounts, type StatusTransactionData } from "../../interfaces/data";
import dayjs from "dayjs";
import { useGetConcepts } from "../../hooks/useGetConcepts";
import { usePCC01Modal } from "../../hooks/usePCC01Modal";
import { PCC01Modal } from "../organisms/PCC01Modal";
import { TransactionStatus } from "../organisms/TransactionStatus";
import { useViewCoau } from "../../../01.dynasty/hooks/03.Gtwy/98/03/useViewCoau";
import { useRegiAuto } from "../../../01.dynasty/hooks/03.Gtwy/98/03/useRegiAuto";
import { LIBADMAUTO01 } from "libADMAUTO01/lib-admauto01";
import { useEvaluation } from "../../hooks/useEvaluation";
import { useDebounce } from "../../hooks/useDebounce";
import { useGetCustomerDetails } from "../../hooks/useGetCustomerDetails";
import { useGetStatusTransaction } from "../../hooks/useGetStatusTransaction";
import { useACH } from "../../hooks/useACH";
import { useGetStatusACH } from "../../hooks/useGetStatusACH";
import { useRegisterTransactions } from "../../hooks/useRegisterTransactions";
import { useRegisterPCC01Form } from "../../hooks/useRegisterPCC01Form";
import { generarComprobanteAch, generarFormularioPcc01 } from "../../utils/generatePDF";
import { useGetAgencies } from "../../hooks/useGetAgencies";
import { useGetCatalogs } from "../../hooks/useGetCatalogs";
import { RNV_SORUCE_PATH } from "../../../01.dynasty/constants/RnvCons";
import type { GenerateACHBody } from "../../interfaces/generatePDF";
import { usePendingTransactions } from "../../hooks/usePendingTransactions";

const { useBreakpoint } = Grid;

interface RequestFormProps {
  view: PagesViewType;
  onChangeView: (view: PagesViewType) => void;
  pendingTransactionDetail: PendingTransactionDetail | null;
  onViewLoading: (loading: boolean) => void;
}

export const RequestForm = ({ onChangeView, pendingTransactionDetail, onViewLoading }: RequestFormProps) => {
  const { notf_cx, session, assetsr } = useContext(RenuevoContext);
  const { activeModal, closeModal, openModal } = useModalContext();
  const { sendACH: sendACHService, isLoadingSendACH, onRefreshCore } = useACH();
  const { onRegisterSmurfing } = useRegisterTransactions();

  const authorizationResolverRef = useRef<((authorization: string) => void) | null>(null);
  const contextAuth = useContext(RenuevoContext);
  const { onRegiSoliAuto } = useRegiAuto();

  const handlerSendAuth = async () => {
    const generarNumeTran = (): number => {
      const timestamp = Date.now();
      const random = Math.floor(Math.random() * 1000);
      return Number(`${timestamp}${random}`.slice(-15));
    };
    const numeTran = generarNumeTran();
    console.log("numero de transferencia", numeTran);
    mainForm.setFieldValue("inptTransactionNumber", numeTran);
    const values = mainForm.getFieldsValue();
    onRegiSoliAuto({
      PROP_PRMT_AUTO: {
        codiRenv: customerDetails.codigoCliente ?? 0,
        numeSoli: 0,

        codiComi: AUTO_CODI_COAU,
        codiRegl: AUTO_CODI_REAU,

        codiModu: 18,
        codiSubm: 1,
        programa: 1,

        timoPref: 0,
        timoCorr: 0,

        moneTran: Number(values.inptSourceCurrency ?? 0),
        tipoCamb: Number(values.inptSourceExchange ?? 1),
        impoTran: Number(values.inptSourceAmount ?? 0),

        glosAuto: values.inptSourceDescription ?? "TRANSFERENCIA ACH",
        obseAuto: `AUTORIZACIÓN TRANSFERENCIA ACH - CLIENTE PRUEBA ${customerDetails.nombreCompleto ?? ""}`,

        acciAuto: [
          {
            tipoAcci: 1,
            rutaServ: "/00.Gtwy.03/03/18/98/01/_@POST_AutorizacionTransaccion",
            cuerEnvi: {
              numeTran: numeTran,
              importe: Number(values.inptSourceAmount ?? 0),
              moneda: Number(values.inptSourceCurrency ?? 0),

              cageCliente: String(customerDetails.codigoCliente ?? 0),
              numeroCuenta: String(values.inptSourceAccount ?? ""),

              estadoAuto: 1,
              resultado: "AUTORIZADO",

              codiAutoMaes: 10,
            },
          },
        ],
      },
    });
  };
  const {
    AUTO_VERI_COAU_isLoading,
    AUTO_COAU_isOpen,
    AUTO_CODI_COAU,
    AUTO_CODI_REAU,
    PARA_AUTO,
    onVeryAutorizacion,
    onChangeStateModal,
  } = useViewCoau();

  const [selectCamera, setSelectCamera] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<SavingAccounts | null>(null);

  const [requiresPCC, setRequiresPCC] = useState<boolean>(false);
  const [pccCompleted, setPccCompleted] = useState<boolean>(false);
  const [pccData, setPccData] = useState<PCC01FormValues | null>(null);
  const { onRegisterPCC01 } = useRegisterPCC01Form();
  const pccCompletedRef = useRef<boolean>(false);

  const [achCompleted, setAchCompleted] = useState<boolean>(false);
  const [achReportData, setAchReportData] = useState<GenerateACHBody | null>(null);
  const [pendingTransactionId, setPendingTransactionId] = useState<number | null>(
    pendingTransactionDetail?.obaTranPendCodiIden ?? null,
  );

  const [transactionNumber, setTransactionNumber] = useState<number>(0);
  const [sendACH, setSendACH] = useState<boolean>(false);
  const printedACHTraceRef = useRef<string | null>(null);
  const pendingRegisteringRef = useRef<boolean>(false);
  const [statusTransaction, setStatusTransaction] = useState<StatusTransactionData | null>(null);
  const [loadingACHRefetch, setLoadingACHRefetch] = useState<boolean>(false);

  const [isLoadingRegister, setIsLoadingRegister] = useState<boolean>(false);

  const {
    concepts: conceptsCamera,
    concepts_isLoading: conceptsCamera_isLoading,
    concepts_isFetching: conceptsCamera_isFetching,
  } = useGetConcepts({ etapa: 1, camaraCodigo: null });
  const {
    concepts: conceptsProduct,
    concepts_isFetching: conceptsProduct_isFetching,
    concepts_isLoading: conceptsProduct_isLoading,
  } = useGetConcepts({ etapa: 3, camaraCodigo: null });
  const {
    concepts: conceptsCurrency,
    concepts_isFetching: conceptsCurrency_isFetching,
    concepts_isLoading: conceptsCurrency_isLoading,
  } = useGetConcepts({ etapa: 4, camaraCodigo: null });
  const {
    concepts: conceptsTargetBank,
    concepts_isFetching: conceptsTargetBank_isFetching,
    concepts_isLoading: conceptsTargetBank_isLoading,
  } = useGetConcepts({ etapa: 2, camaraCodigo: selectCamera, _enabled: selectCamera !== null });

  const isLoadingConcepts =
    conceptsCamera_isLoading ||
    conceptsCamera_isFetching ||
    conceptsProduct_isFetching ||
    conceptsProduct_isLoading ||
    conceptsCurrency_isLoading ||
    conceptsCurrency_isFetching ||
    conceptsTargetBank_isLoading ||
    conceptsTargetBank_isFetching;

  const conceptsTransactionType: TransactionConcepts = {
    camera: conceptsCamera,
    product: conceptsProduct,
  };

  const conceptsSourceConfiguration: SourceConfigurationConcepts = {
    currency: conceptsCurrency,
  };

  const conceptsTargetConfiguration: TargetConfigurationConcepts = {
    targetBank: conceptsTargetBank,
    camera: conceptsCamera,
    product: conceptsProduct,
  };

  const screens = useBreakpoint();
  console.log(screens);

  const [mainForm] = Form.useForm<RegisterTransactionFormValues>();
  const cameraValue = Form.useWatch("inptCamera", mainForm);
  const ammountValue = Form.useWatch("inptSourceAmount", mainForm);
  const debouncedAmount = useDebounce(ammountValue, 500);
  const currencyValue = Form.useWatch("inptSourceCurrency", mainForm);
  const transactionNumberValue = Form.useWatch("inptTransactionNumber", mainForm);

  const [traceNumberACH, setTraceNumberACH] = useState<string | "">("");
  const [startPollingACH, setStartPollingACH] = useState<boolean>(false);
  const { statusACH, statusACH_isFetching, statusACH_refetch } = useGetStatusACH({
    traceNumber: traceNumberACH,
    _enabled: startPollingACH && traceNumberACH !== "",
  });

  const [startPolling, setStartPolling] = useState<boolean>(false);
  const { statusTransactionAuth } = useGetStatusTransaction({
    numeTran: transactionNumber,
    _enabled: startPolling && transactionNumber !== 0,
  });

  const { customerDetails } = useGetCustomerDetails({
    codigoCliente: selectedUser?.codigoCliente ?? 0,
    idTipoCliente: selectedUser?.tipoPersona ?? 0,
  });

  const { agencies, agencies_isFetching, agencies_isLoading } = useGetAgencies();
  const { catalogs, catalogs_isLoading, catalogs_isFetching } = useGetCatalogs();
  const { registerPendingTransaction, updatePendingTransaction, registerPendingTransaction_isLoading, updatePendingTransaction_isLoading } =
    usePendingTransactions({
      estadoProceso: 1,
      _enabled: false,
    });

  const { evaluation } = useEvaluation({
    codigoCliente: selectedUser?.codigoCliente ?? 0,
    idTipoCliente: selectedUser?.tipoPersona ?? 0,
    importe: debouncedAmount ?? 0,
    moneda: currencyValue ?? 0,
    _enabled:
      (selectedUser?.codigoCliente ?? 0) !== 0 &&
      (selectedUser?.tipoPersona ?? 0) !== 0 &&
      (debouncedAmount ?? 0) !== 0 &&
      (currencyValue ?? 0) !== 0,
  });

  /*   const {
    view: viewCustomerModal,
    onSetView,
    searchValues,
    isLoading: isLoadingCustomerModal,
    customers: dataSearch,
    form: customerModalForm,
    ...clientModalConfiguration
  } = useClientModal({
    type: activeModal as ModalId,
    closeModal: closeModal,
    onSuccess: (message) => {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_succ",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiCheckCircle} size={1} />,
        rnv_notificationTitle: "¡ PROCESO EXITOSO !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${message}`,
        rnv_notificationTime: 5,
      });
    },
    onError: (message) => {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${message}`,
        rnv_notificationTime: 5,
      });
    },
  }); */

  const {
    isLoading: isLoadingDebitAccountModal,
    savingAccounts: dataDebitModal,
    form: debitAccountModalForm,
    ...debitAccountModalConfiguration
  } = useDebitAccountModal({
    type: activeModal as ModalId,
    closeModal: closeModal,
    onError: (message) => {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${message}`,
        rnv_notificationTime: 5,
      });
    },
  });

  const {
    form: pccModalForm,
    view: viewPCCModal,
    onSetView: onSetViewPCCModal,
    isLoading: isLoadingPCCModal,
    ...pcc01ModalConfiguration
  } = usePCC01Modal({
    type: activeModal as ModalId,
    loadUser: customerDetails,
    onSuccessForm: (data) => {
      setPccData(data);
    },
    closeModal: () => {
      if (!pccCompletedRef.current) {
        setPccCompleted(false);
      }
      closeModal();
    },
    onSuccess: () => {
      pccCompletedRef.current = true;
      setPccCompleted(true);
    },
  });

  const { ...authorizationModalConfiguration } = useAuthorizationModal({
    type: activeModal as ModalId,
    closeModal: closeModal,
  });

  const handleSelectAccount = (data: SavingAccounts) => {
    mainForm.setFieldValue("inptSourceAccount", data.numeroCuenta);
    setSelectedUser(data);
    closeModal();
  };

  const handleRegisterTransaction = async () => {
    setIsLoadingRegister(true);
    try {
      await mainForm.validateFields();
      const values = mainForm.getFieldsValue([
        "inptProduct",
        "inptSourceDescription",
        "inptSourceOriginFounds",
        "inptSourceDestinationFounds",
      ]);
      const responseRefresh = await onRefreshCore({
        numeroTransaccion: statusACH.numeroTransaccion,
        traceNumber: statusACH.traceNumber,
        usuarioOperacion: session.UsuarioADCore,
      });
      if (!responseRefresh.ok) {
        if (pendingTransactionId) {
          await updatePendingTransaction({
            obaTranPendCodiIden: pendingTransactionId,
            estadoProceso: 1,
            marcaBaja: 0,
            numeroTransaccion: Number(statusACH.numeroTransaccion ?? 0),
            traceNumber: statusACH.traceNumber,
            numeroAutorizacion: Number(transactionNumber || mainForm.getFieldValue("inptTransactionNumber") || 0),
            estadoAch: Number(statusACH.estado ?? 0),
            estadoAutorizacion: 2,
            ultimoPaso: "ERROR_CORE",
            descripcionError: "No se pudo completar la transacción en core",
            jsonRespCore: JSON.stringify(responseRefresh),
            usuario: session.UsuarioADCore,
          });
        }
        throw new Error("NO SE PUDO ACTUALIZAR LOS DATOS EN EL CORE, CONTÁCTE A SOPORTE TÉCNICO");
      }
      if (pendingTransactionId) {
        await updatePendingTransaction({
          obaTranPendCodiIden: pendingTransactionId,
          estadoProceso: 2,
          marcaBaja: 1,
          numeroTransaccion: Number(statusACH.numeroTransaccion ?? 0),
          traceNumber: statusACH.traceNumber,
          numeroAutorizacion: Number(transactionNumber || mainForm.getFieldValue("inptTransactionNumber") || 0),
          estadoAch: Number(statusACH.estado ?? 0),
          estadoAutorizacion: 2,
          ultimoPaso: "CORE_COMPLETADO",
          descripcionError: "",
          jsonRespCore: JSON.stringify(responseRefresh.data ?? responseRefresh),
          usuario: session.UsuarioADCore,
        });
      }
      const responseSmurfing = await onRegisterSmurfing(customerDetails, statusACH, values, evaluation);
      if (!responseSmurfing.ok) {
        throw new Error("NO SE PUEDO REGISTRAR EL PITUFEO, CONTÁCTE A SOPORTE TÉCNICO");
      }
      if (evaluation.requierePcc) {
        const values = mainForm.getFieldsValue([
          "inptProduct",
          "inptSourceDescription",
          "inptSourceCurrency",
          "inptSourceAmount",
          "inptSourceOriginFounds",
          "inptSourceDestinationFounds",
        ]);
        const responsePCC = await onRegisterPCC01(pccData, customerDetails, evaluation, values, statusACH);
        console.log(responsePCC);
        if (!responsePCC.ok) {
          RnvToast({
            rnv_notificationResponse: notf_cx,
            rnv_classType: "rnv_ntf_warn",
            rnv_notificacionPosition: "bottomRight",
            rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
            rnv_notificationTitle: "¡ ADVERTENCIA !",
            rnv_notificationMessage: `${session.UsuarioADCore}: OCURRIO UN PROBLEMA AL REGISTRAR LA TRANSACCIÓN, CONTÁCTESE CON SOPORTE TÉCNICO`,
            rnv_notificationTime: 0,
          });
        }
        if (responsePCC.ok) {
          RnvToast({
            rnv_notificationResponse: notf_cx,
            rnv_classType: "rnv_ntf_succ",
            rnv_notificacionPosition: "bottomRight",
            rnv_notificationIcon: <Icon path={mdiCheckCircle} size={1} />,
            rnv_notificationTitle: "¡ PROCESO EXITOSO !",
            rnv_notificationMessage: `${session.UsuarioADCore}: TRANSACCIÓN REGISTRADA CORRECTAMENTE`,
            rnv_notificationTime: 0,
          });
          const mainValues = mainForm.getFieldsValue();
          console.log("estos son los datos del formulario pcc ", pccData);
          const agency = agencies.find((el) => el.admAgenRegiCodiAgen === Number(session.CodigoAgenciaCore));
          const city = catalogs.ciudades.find((el) => el.codigo === agency?.admAgenRegiCodiCiud);
          if (!agency || !city) {
            throw new Error("NO SE ENCONTRO NINGUNA AGENCIA PARA REALIZAR EL FORMULARIO PCC-01");
          }
          const findConcept = (items: { codigo: number; descripcion: string }[], code?: number | string) =>
            items.find((el) => el.codigo === Number(code))?.descripcion ?? "";
          const getDocumentDescription = (code?: number) => findConcept(catalogs.tipoDocumento, code);
          const getPersonTypeDescription = (code?: number) => findConcept(catalogs.tiposPersona, code);
          const getMaritalStatusDescription = (code?: number) => findConcept(catalogs.estadosCiviles, code);
          const buildFullName = (data: PCC01FormValues) =>
            `${data.inptPCCName}${data.inptPCCFirstLastName ? ` ${data.inptPCCFirstLastName}` : ""}${data.inptPCCSecondLastName ? ` ${data.inptPCCSecondLastName}` : ""}${data.inptPCCMarriedLastName ? ` ${data.inptPCCMarriedLastName}` : ""}`;
          const buildDocument = (data: PCC01FormValues) =>
            `${data.inptPCCDocumentNumber}${data.inptPCCComplement ? `${data.inptPCCComplement}` : ""}${data.inptPCCExtent ? `${data.inptPCCExtent}` : ""}`;
          const auxiliaryPerson =
            pccData && !pccData.inptPCCHolder
              ? {
                  actividadEconomica: findConcept(catalogs.actividadesEconomicas, pccData.inptPCCActivity),
                  cargo: "",
                  ciudad: pccData.inptPCCCity,
                  direccion: pccData.inptPCCAddress,
                  direccionTrabajo: pccData.inptPCCAddressCompany,
                  documentoIdentidad: buildDocument(pccData),
                  empresaTrabajo: pccData.inptPCCCompany,
                  estadoCivil: getMaritalStatusDescription(pccData.inptPCCMaritalStatus),
                  nacionalidad: pccData.inptPCCNationality,
                  nombreCompleto: buildFullName(pccData),
                  paisResidencia: "BOLIVIA",
                  profesion: findConcept(catalogs.profesiones, pccData.inptPCCProfession),
                  telefonos: pccData.inptPCCPhone,
                  tipoDocumento: getDocumentDescription(pccData.inptPCCDocument),
                  tipoPersona: getPersonTypeDescription(pccData.inptPCCCustomerType),
                  zona: pccData.inptPCCZone,
                }
              : undefined;
          generarFormularioPcc01({
            actividadEconomica: customerDetails.actividadEconomicaDescripcion,
            agencia: `${session.CodigoAgenciaCore} - ${agency.admAgenRegiDescAgen}`,
            cargo: customerDetails.cargoTrabajo,
            ciudad: customerDetails.ciudadDescripcion,
            ciudadAgencia: city.descripcion,
            cuentaDestino: mainValues.inptTargetAccount,
            cuentaOrigen: mainValues.inptSourceAccount,
            destinoFondos: mainValues.inptSourceDestinationFounds,
            diaMes: mainValues.inptDate ? dayjs(mainValues.inptDate).format("DD") : "",
            dineroPropio: pccData ? (pccData.inptPCCHolder ? "SI" : "NO") : "NO",
            direccion: customerDetails.direccionDomicilio,
            direccionAgencia: agency.admAgenRegiDireAgen,
            direccionTrabajo: customerDetails.direccionTrabajo,
            documentoIdentidad: customerDetails.documentoIdentidad,
            empresaTrabajo: customerDetails.empresaTrabajo || customerDetails.lugarTrabajo,
            estadoCivil: customerDetails.estadoCivilDescripcion,
            fecha: dayjs(mainValues.inptDate).format("DD/MM/YYYY"),
            funcionarioReceptor: "",
            funcionarioSupervisor: "",
            importeOriginal: String(mainValues.inptSourceAmount),
            importeUsd: String(evaluation.importeUsd),
            lugar: "",
            modulo: "18",
            nacionalidad: customerDetails.nacionalidad,
            nit: "1020601026",
            nombreCompleto: customerDetails.nombreCompleto,
            numeroFormulario: String(responsePCC.data.numeroFormulario),
            numeroTransaccion: mainValues.inptTransactionNumber,
            origenFondos: mainValues.inptSourceOriginFounds,
            paisResidencia: "BOLIVIA",
            profesion: customerDetails.profesionDescripcion,
            razonSocial: "DIACONIA FRIF - IFD",
            telefonos: customerDetails.celular || customerDetails.telefono,
            tipoDocumento: customerDetails.tipoDocumentoDescripcion,
            tipoPersona: customerDetails.tipoPersonaDescripcion,
            tipoTransaccion: "ACH",
            zona: customerDetails.zona,
            beneficiarioEconomico: auxiliaryPerson,
          });
          onChangeView(PagesView.Home);
        }
      }
      onChangeView(PagesView.Home);
    } catch (error: any) {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${error.message || "NO SE PUEDE REGISTRAR LA TRANSACCIÓN"}`,
        rnv_notificationTime: 0,
      });
    } finally {
      setIsLoadingRegister(false);
    }
  };

  const handleAuthorization = async (): Promise<string> => {
    return new Promise((resolve) => {
      authorizationResolverRef.current = resolve;

      const valores = [
        {
          nameVaria: "montTotal",
          valueNume: Number(mainForm.getFieldValue("inptSourceAmount") || 0),
          valueCade: "",
        },
        {
          nameVaria: "montPtgar",
          valueNume: 0,
          valueCade: "",
        },
        {
          nameVaria: "montCdnar",
          valueNume: 0,
          valueCade: "",
        },
        {
          nameVaria: "montDmora",
          valueNume: 0,
          valueCade: "",
        },
      ];

      const configAuthList = [
        {
          codiReglMaes: 1023,
        },
      ];

      onVeryAutorizacion(1, 18, 1, 1, configAuthList, valores);
    });
  };

  const handleEvaluatePCC = async () => {
    try {
      await mainForm.validateFields([
        "inptSourceAccount",
        "inptSourceAmount",
        "inptSourceCurrency",
        "inptSourceDescription",
        "inptSourceOriginFounds",
        "inptSourceDestinationFounds",
      ]);
    } catch (error: any) {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${error.message || "DEBE DE LLENAR LOS CAMPOS REQUERIDOS PARA CONTINUAR CON LA AUTORIZACIÓN"}`,
        rnv_notificationTime: 0,
      });
    }
  };

  const handleSendACH = async () => {
    try {
      await mainForm.validateFields([
        "inptSourceAccount",
        "inptTargetBank",
        "inptTargetAccountType",
        "inptSourceCurrency",
        "inptSourceAmount",
        "inptSourceDescription",
        "inptSourceOriginFounds",
        "inptSourceDestinationFounds",
      ]);
      const values = mainForm.getFieldsValue([
        "inptSourceAccount",
        "inptTargetBank",
        "inptTargetAccountType",
        "inptTargetAccount",
        "inptTargetAccountName",
        "inptTargetCI",
        "inptSourceCurrency",
        "inptSourceAmount",
        "inptSourceDescription",
        "inptSourceOriginFounds",
        "inptSourceDestinationFounds",
      ]);
      console.log(values);
      const response = await sendACHService(values);
      if (!response.ok) {
        if (pendingTransactionId) {
          await updatePendingTransaction({
            obaTranPendCodiIden: pendingTransactionId,
            estadoProceso: 1,
            marcaBaja: 0,
            estadoAch: 9,
            estadoAutorizacion: 2,
            ultimoPaso: "ERROR_ACH",
            descripcionError: "No se pudo enviar la transaccion ACH",
            usuario: session.UsuarioADCore,
          });
        }
        throw new Error("HUBO UN PROBLEMA CON LA TRANSFERENCIA ACH, CONTACTAR CON SOPORTE TÉCNICO");
      }
      if (response.ok) {
        if (pendingTransactionId) {
          await updatePendingTransaction({
            obaTranPendCodiIden: pendingTransactionId,
            estadoProceso: 1,
            marcaBaja: 0,
            numeroTransaccion: Number(mainForm.getFieldValue("inptTransactionNumber") ?? 0),
            traceNumber: response.data.traceNumber,
            numeroAutorizacion: Number(transactionNumber || mainForm.getFieldValue("inptTransactionNumber") || 0),
            estadoAch: 1,
            estadoAutorizacion: 2,
            ultimoPaso: "ACH_ENVIADO",
            jsonRespAch: JSON.stringify(response.data ?? response),
            usuario: session.UsuarioADCore,
          });
        }
        RnvToast({
          rnv_notificationResponse: notf_cx,
          rnv_classType: "rnv_ntf_succ",
          rnv_notificacionPosition: "bottomRight",
          rnv_notificationIcon: <Icon path={mdiCheckCircle} size={1} />,
          rnv_notificationTitle: "¡ PROCESO EXITOSO !",
          rnv_notificationMessage: `${session.UsuarioADCore}: ${response.data.mensaje.toLocaleUpperCase()}`,
          rnv_notificationTime: 5,
        });
        setStatusTransaction({
          numeroTransaccion: mainForm.getFieldValue("inptTransactionNumber"),
          traceNumber: response.data.traceNumber,
          descripcion: mainForm.getFieldValue("inptSourceDescription"),
          estadoACH: "0",
          estadoActual: "0",
        });
        setTraceNumberACH(response.data.traceNumber);
        setStartPollingACH(true);
        return;
      }
    } catch (error: any) {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: ${error.message || "NO SE PUEDE ENVIAR LA INFORMACION PARA LA TRANSFERENCIA ACH"}`,
        rnv_notificationTime: 0,
      });
    }
  };

  const printACHReport = async (data: GenerateACHBody) => {
    try {
      await generarComprobanteAch(data);
    } catch (error) {
      console.error("No se pudo generar el comprobante ACH con logo", error);
      await generarComprobanteAch({
        ...data,
        header: {
          ...data.header,
          logoUrl: undefined,
        },
      });
    }
  };

  const registerCurrentPendingTransaction = async () => {
    if (pendingTransactionId || pendingRegisteringRef.current) return;

    const values = mainForm.getFieldsValue();
    pendingRegisteringRef.current = true;

    try {
      const response = await registerPendingTransaction({
        cuentaOrigen: String(values.inptSourceAccount ?? ""),
        codigoCliente: Number(customerDetails.codigoCliente ?? selectedUser?.codigoCliente ?? 0),
        nombreCliente: customerDetails.nombreCompleto ?? selectedUser?.nombreCliente ?? "",
        codigoBancoDestino: Number(values.inptTargetBank ?? 0),
        cuentaDestino: String(values.inptTargetAccount ?? ""),
        nombreDestino: String(values.inptTargetAccountName ?? ""),
        documentoDestino: String(values.inptTargetCI ?? ""),
        importe: Number(values.inptSourceAmount ?? 0),
        moneda: Number(values.inptSourceCurrency ?? 0),
        tipoCambio: Number(values.inptSourceExchange ?? evaluation?.tipoCambio ?? 1),
        glosa: String(values.inptSourceDescription ?? "TRANSFERENCIA ACH"),
        origenFondos: String(values.inptSourceOriginFounds ?? ""),
        destinoFondos: String(values.inptSourceDestinationFounds ?? ""),
        jsonEnviado: JSON.stringify({
          form: values,
          authorization: {
            numeroAutorizacion: transactionNumber,
            estadoAutorizacion: statusTransactionAuth?.estado,
            resultado: statusTransactionAuth?.resultado,
          },
        }),
        codigoAgencia: Number(session.CodigoAgenciaCore ?? 0),
        usuario: session.UsuarioADCore,
      });

      const responseData = (response as any)?.data ?? response;
      const id = responseData?.obaTranPendCodiIden;
      if (id) setPendingTransactionId(Number(id));
    } finally {
      pendingRegisteringRef.current = false;
    }
  };

  const handlePrintACHReport = async () => {
    if (!achReportData) {
      return RnvToast({
        rnv_notificationResponse: notf_cx,
        rnv_classType: "rnv_ntf_warn",
        rnv_notificacionPosition: "bottomRight",
        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
        rnv_notificationTitle: "¡ ADVERTENCIA !",
        rnv_notificationMessage: `${session.UsuarioADCore}: NO EXISTEN DATOS DEL COMPROBANTE ACH PARA REIMPRIMIR`,
        rnv_notificationTime: 5,
      });
    }

    await printACHReport(achReportData);
  };

  useEffect(() => {
    if (!pendingTransactionDetail) return;

    let savedForm: Partial<RegisterTransactionFormValues> = {};
    try {
      const savedPayload = pendingTransactionDetail.jsonEnviado ? JSON.parse(pendingTransactionDetail.jsonEnviado) : {};
      savedForm = savedPayload.form ?? {};
    } catch {
      savedForm = {};
    }

    mainForm.setFieldsValue({
      ...savedForm,
      inptSourceAccount: pendingTransactionDetail.cuentaOrigen,
      inptTargetBank: String(pendingTransactionDetail.codigoBancoDestino),
      inptTargetAccountType: savedForm.inptTargetAccountType ?? "1",
      inptTargetAccount: pendingTransactionDetail.cuentaDestino,
      inptTargetAccountName: pendingTransactionDetail.nombreDestino,
      inptTargetCI: pendingTransactionDetail.documentoDestino,
      inptSourceAmount: pendingTransactionDetail.importe,
      inptSourceCurrency: pendingTransactionDetail.moneda,
      inptSourceExchange: String(pendingTransactionDetail.tipoCambio),
      inptSourceDescription: pendingTransactionDetail.glosa,
      inptSourceOriginFounds: pendingTransactionDetail.origenFondos,
      inptSourceDestinationFounds: pendingTransactionDetail.destinoFondos,
    });

    setPendingTransactionId(pendingTransactionDetail.obaTranPendCodiIden);
    setSelectedUser({
      numeroCuenta: pendingTransactionDetail.cuentaOrigen,
      codigoAgencia: 0,
      tipoCaja: 0,
      moneda: pendingTransactionDetail.moneda,
      manejo: 0,
      saldoActual: 0,
      saldoAnterior: 0,
      saldoDisponible: 0,
      fechaApertura: "",
      fechaUltimoMovimiento: "",
      estadoCuenta: 0,
      codigoCliente: pendingTransactionDetail.codigoCliente,
      nombreCliente: pendingTransactionDetail.nombreCliente,
      numeroDocumento: "",
      numeroRuc: "",
      tipoPersona: 1,
      estadoCliente: 0,
    });

    if (pendingTransactionDetail.traceNumber) {
      setStatusTransaction({
        numeroTransaccion: "",
        traceNumber: pendingTransactionDetail.traceNumber,
        descripcion: pendingTransactionDetail.glosa,
        estadoACH: String(pendingTransactionDetail.estadoProceso),
        estadoActual: String(pendingTransactionDetail.estadoProceso),
      });
      setTraceNumberACH(pendingTransactionDetail.traceNumber);
      setStartPollingACH(true);
    } else if (savedForm.inptTransactionNumber) {
      setTransactionNumber(Number(savedForm.inptTransactionNumber));
      setStartPolling(true);
    }

    setSendACH(true);
  }, [pendingTransactionDetail, mainForm]);

  useEffect(() => {
    if (cameraValue) {
      setSelectCamera(Number(cameraValue));
      mainForm.setFieldValue("inptTargetBank", undefined);
    }
  }, [cameraValue]);

  useEffect(() => {
    if (transactionNumberValue) {
      setTransactionNumber(Number(transactionNumberValue));
    }
  }, [transactionNumberValue]);

  useEffect(() => {
    if (!ammountValue || !selectedUser || !evaluation) return;
    const tipoCambio = evaluation?.tipoCambio ?? "";

    mainForm.setFieldsValue({
      inptSourceExchange: String(tipoCambio),
    });
  }, [selectedUser, ammountValue, evaluation]);

  useEffect(() => {
    if (!evaluation || !selectedUser) return;

    if (evaluation.requierePcc) {
      setRequiresPCC(true);

      if (!pccCompleted) {
        openModal(MODAL_IDS.PCC01);
      }
    } else {
      setRequiresPCC(false);
      setPccCompleted(true);
    }
  }, [evaluation]);

  useEffect(() => {
    if (statusTransactionAuth?.estado === 1) {
      void registerCurrentPendingTransaction();
      setSendACH(true);
      setStartPolling(false);
    }
  }, [statusTransactionAuth]);

  useEffect(() => {
    if (statusACH?.codigo === "00") {
      setStatusTransaction({
        numeroTransaccion: String(statusACH.numeroTransaccion),
        traceNumber: String(statusACH.traceNumber),
        descripcion: statusACH.mensaje,
        estadoACH: String(statusACH.estado),
        estadoActual: String(statusACH.estado),
      });
      const values = mainForm.getFieldsValue();
      const agency = agencies.find((el) => el.admAgenRegiCodiAgen === Number(session.CodigoAgenciaCore));
      const reportData: GenerateACHBody = {
        numeroTransaccion: String(statusACH.numeroTransaccion),
        traceNumber: statusACH.traceNumber,
        bancoDestino: values.inptTargetBank,
        cuentaDestino: values.inptTargetAccount,
        cuentaOrigen: values.inptSourceAccount,
        destinoFondos: values.inptSourceDestinationFounds,
        estadoDescripcion: statusACH.estadoDescripcion,
        glosa: values.inptSourceDescription,
        importe: String(values.inptSourceAmount),
        moneda: ["", "BS", "USD"][values.inptSourceCurrency],
        nombreDestino: values.inptTargetAccountName,
        origenFondos: values.inptSourceOriginFounds,
        usuarioOperacion: session.UsuarioNBCore,
        header: {
          agencia: agency
            ? `${session.CodigoAgenciaCore} - ${agency.admAgenRegiDescAgen}`
            : session.DescripcionAgencia || session.CodigoAgenciaCore,
          emitidoPor: session.UsuarioADCore || session.UsuarioNBCore,
          entidad: "DIACONIA FRIF - IFD",
          logoUrl: assetsr?.[0] ? `${RNV_SORUCE_PATH}${assetsr[0]}` : undefined,
          modulo: "NEGOCIOS",
          nit: "1020601026",
        },
      };

      setAchReportData(reportData);
      if (printedACHTraceRef.current !== statusACH.traceNumber) {
        printedACHTraceRef.current = statusACH.traceNumber;
        void printACHReport(reportData);
      }
      setStartPollingACH(false);
      setAchCompleted(true);
    }
  }, [statusACH, statusACH_isFetching]);

  useEffect(() => {
    onViewLoading(
      isLoadingConcepts ||
        isLoadingSendACH ||
        loadingACHRefetch ||
        isLoadingRegister ||
        registerPendingTransaction_isLoading ||
        updatePendingTransaction_isLoading ||
        agencies_isFetching ||
        agencies_isLoading ||
        catalogs_isLoading ||
        catalogs_isFetching,
    );
  }, [
    isLoadingConcepts,
    isLoadingSendACH,
    loadingACHRefetch,
    isLoadingRegister,
    registerPendingTransaction_isLoading,
    updatePendingTransaction_isLoading,
    agencies_isLoading,
    agencies_isFetching,
    catalogs_isLoading,
    catalogs_isFetching,
    onViewLoading,
  ]);

  return (
    <RnvBox>
      <Card
        className="w-100 request-card"
        variant="borderless"
        size="small"
        title={
          <Row>
            <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12} className="title-container title-container__one">
              <div className="rnv_title">
                <span className="rnv_h3">NUEVA SOLICITUD</span>
              </div>
            </Col>
            <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12} className="title-container title-container__two">
              <Button
                className="rnv_bts_dft"
                icon={<Icon path={mdiClose} size={1} />}
                children="Cancelar"
                onClick={() => onChangeView(PagesView.Home)}
              />
              {achCompleted && (
                <Button
                  className="rnv_btp_dft"
                  icon={<Icon path={mdiPlus} size={1} />}
                  children="Registrar"
                  onClick={handleRegisterTransaction}
                />
              )}
            </Col>
          </Row>
        }
      >
        <Row>
          <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24} className="title-container__content">
            <Form
              form={mainForm}
              initialValues={{
                inptDate: dayjs(),
                inptSourceOriginFounds: "",
                inptSourceDestinationFounds: "",
                inptSourceDescription: "",
                inptTargetAccountType: 1,
              }}
            >
              <TransactionType concepts={conceptsTransactionType} />
              <SourceConfiguration
                concepts={conceptsSourceConfiguration}
                onEvaluatePCC={handleEvaluatePCC}
                requirePCC={requiresPCC}
              />
              <TargetConfiguration
                form={mainForm}
                concepts={conceptsTargetConfiguration}
                onAuthorization={async () => {
                  try {
                    await mainForm.validateFields([
                      "inptTargetBank",
                      "inptTargetAccountName",
                      "inptTargetCI",
                      "inptTargetAccount",
                    ]);

                    if (requiresPCC && !pccCompletedRef.current) {
                      return RnvToast({
                        rnv_notificationResponse: notf_cx,
                        rnv_classType: "rnv_ntf_warn",
                        rnv_notificacionPosition: "bottomRight",
                        rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
                        rnv_notificationTitle: "¡ ADVERTENCIA !",
                        rnv_notificationMessage: `${session.UsuarioADCore}: DEBE COMPLETAR EL FORMULARIO PCC-01 ANTES DE CONTINUAR`,
                        rnv_notificationTime: 0,
                      });
                    }

                    handleAuthorization();
                    setStartPolling(true);
                  } catch (error) {
                    return RnvToast({
                      rnv_notificationResponse: notf_cx,
                      rnv_classType: "rnv_ntf_warn",
                      rnv_notificacionPosition: "bottomRight",
                      rnv_notificationIcon: <Icon path={mdiAlert} size={1} />,
                      rnv_notificationTitle: "¡ ADVERTENCIA !",
                      rnv_notificationMessage: `${session.UsuarioADCore}: COMPLETE LOS CAMPOS DESTINO PARA CONTINUAR`,
                      rnv_notificationTime: 0,
                    });
                  }
                }}
              />
              <TransactionStatus
                sendACH={sendACH}
                onSendACH={handleSendACH}
                status={statusTransaction}
                canPrintACH={Boolean(achReportData)}
                onPrintACH={handlePrintACHReport}
                onRefreshStatusACH={async () => {
                  setLoadingACHRefetch(true);
                  try {
                    await statusACH_refetch();
                  } finally {
                    setLoadingACHRefetch(false);
                  }
                }}
              />
            </Form>
          </Col>
        </Row>
      </Card>

      <LIBADMAUTO01
        propsRoot={{ context: contextAuth }}
        propsLibAuto01={{
          handleCloseModalAuto: () => onChangeStateModal(false),
          onAutoRegiTranscAuto: () => {
            onChangeStateModal(false);
            handlerSendAuth();
          },
          loadgAuto: AUTO_VERI_COAU_isLoading,
          numeTrans: 0,
          openModal: AUTO_COAU_isOpen,
          paramAuto: PARA_AUTO,
        }}
      />

      {/*       <ModalShell config={clientModalConfiguration}>
        <CustomerModal
          form={customerModalForm}
          view={viewCustomerModal}
          onSelectView={onSetView}
          isLoading={isLoadingCustomerModal}
          dataSearch={dataSearch}
          searchValues={searchValues}
        />
      </ModalShell> */}
      <ModalShell config={debitAccountModalConfiguration}>
        <DebitAccountFields
          form={debitAccountModalForm}
          isLoading={isLoadingDebitAccountModal}
          data={dataDebitModal}
          onSelectAccount={handleSelectAccount}
        />
      </ModalShell>
      <ModalShell config={authorizationModalConfiguration}>
        <AuthorizationFields />
      </ModalShell>
      <ModalShell config={pcc01ModalConfiguration}>
        <PCC01Modal
          form={pccModalForm}
          view={viewPCCModal}
          onSetView={onSetViewPCCModal}
          isLoading={isLoadingPCCModal}
          catalogs={catalogs}
        />
      </ModalShell>
    </RnvBox>
  );
};
