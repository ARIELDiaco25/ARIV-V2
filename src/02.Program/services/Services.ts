import { useContext } from "react";
import { RenuevoContext } from "../../01.dynasty/context";
import { Api } from "./Api";
import { useTransProxy } from "../../01.dynasty/hooks/00.Dyna";
import axios from "axios";
import type {
  PostConcepts,
  PostCustomerDetails,
  PostEvaluation,
  PostFinancialSave,
  PostRefreshCore,
  PostPendingTransactionDetail,
  PostRegisterPendingTransaction,
  PostRegisterFormPCC01,
  PostRegisterSmurfing,
  PostSavingAccounts,
  PostSearchPendingTransactions,
  PostSearchCustomers,
  PostSendACH,
  PostStatusACH,
  PostStatusTransaction,
  PostTransfers,
  PostUpdatePendingTransactionState,
  PostUnusualSave,
} from "../interfaces/services";

interface PathEndPoinst {
  PATH: string;
  METHOD: string;
}

type PathsRnvMServicesType = Record<string, PathEndPoinst>;

function extractMethodFromPath(path: string): string {
  const match = path.match(/_@[A-Za-z0-9_]+/);
  if (match) return match[0];

  const last = path.split(/[?/]/).filter(Boolean).pop();
  if (last?.startsWith("_@")) return last;
  throw new Error("No se encontró un método que empiece con '_@' en el PATH");
}

function makeEndpoint(path: string): PathEndPoinst {
  return {
    PATH: path,
    METHOD: extractMethodFromPath(path),
  };
}
const Gtwy = "/00.Gtwy.03";

const PathsRnvMServices: PathsRnvMServicesType = {
  GET_ParametrosGenerales: makeEndpoint(`${Gtwy}/02/17/09/09/_@POST_GetListParametrosGenerales`),
  GET_CustomerDetails: makeEndpoint(`${Gtwy}/03/18/01/03/_@ObtenerDetalle`),
  GET_StatusTransaction: makeEndpoint(`${Gtwy}/03/18/98/01/_@GET_EstadoAutorizacion`),
  GET_ListarAgencias: makeEndpoint(`${Gtwy}/03/98/01/05/_@GET_ListAgenciaRegistro`),
  POST_Transfers: makeEndpoint(`${Gtwy}/03/18/02/01/_@TransferenciasPlataforma`),
  POST_PendingTransactionRegister: makeEndpoint(`${Gtwy}/03/18/02/02/_@Registrar`),
  POST_PendingTransactionSearch: makeEndpoint(`${Gtwy}/03/18/02/02/_@Buscar`),
  POST_PendingTransactionDetail: makeEndpoint(`${Gtwy}/03/18/02/02/_@ObtenerDetalle`),
  POST_PendingTransactionUpdate: makeEndpoint(`${Gtwy}/03/18/02/02/_@ActualizarEstado`),
  POST_SavingAccounts: makeEndpoint(`${Gtwy}/03/18/02/01/_@CajasAhorro`),
  POST_Concepts: makeEndpoint(`${Gtwy}/03/18/02/01/_@Conceptos`),
  POST_Catalogs: makeEndpoint(`${Gtwy}/03/18/01/00/_@InicializarCatalogos`),
  POST_SearchCustomers: makeEndpoint(`${Gtwy}/03/18/01/03/_@BuscarPorCi`),
  POST_UnusualSave: makeEndpoint(`${Gtwy}/03/18/01/08/_@Guardar`),
  POST_FinancialSave: makeEndpoint(`${Gtwy}/03/18/01/04/_@Guardar`),
  POST_Evaluation: makeEndpoint(`${Gtwy}/03/18/01/06/_@Evaluar`),
  POST_SendACH: makeEndpoint(`${Gtwy}/03/18/03/01/_@EnviarAsync`),
  POST_StatusACH: makeEndpoint(`${Gtwy}/03/18/03/01/_@ConsultarEstado`),
  POST_RefreshCore: makeEndpoint(`${Gtwy}/03/18/03/01/_@ActualizarCore`),
  POST_RegisterSmurfing: makeEndpoint(`${Gtwy}/03/18/01/07/_@Registrar`),
  POST_RegisterPCC01: makeEndpoint(`${Gtwy}/03/18/01/01/_@Guardar`),
};

export const Services = () => {
  const { mode_dev } = useContext(RenuevoContext);
  const { WsdlDiaconiaGDIPRUS01 } = Api();
  const { rnvProxyPetition } = useTransProxy();

  const get_GeneralParams = async () => {
    try {
      const { METHOD, PATH } = PathsRnvMServices.GET_ParametrosGenerales;
      const response = await rnvProxyPetition(
        mode_dev,
        1,
        "GET",
        WsdlDiaconiaGDIPRUS01,
        `${PATH}?Metodo=${METHOD}`,
        {},
      );
      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REALIZAR LA CONSULTA DE LOS PARAMETROS GENERALES");
    }
  };

  const get_CustomerDetails = async ({ codigoCliente, idTipoCliente }: PostCustomerDetails) => {
    try {
      const { PATH } = PathsRnvMServices.GET_CustomerDetails;
      const response = await rnvProxyPetition(
        mode_dev,
        1,
        "GET",
        WsdlDiaconiaGDIPRUS01,
        `${PATH}?idTipoCliente=${idTipoCliente}&codigoCliente=${codigoCliente}`,
        {},
      );
      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REALIZAR LA CONSULTA DE LOS DETALLES DEL CLIENTE");
    }
  };

  const get_StatusTransaction = async ({ numeTran }: PostStatusTransaction) => {
    try {
      const { PATH } = PathsRnvMServices.GET_StatusTransaction;
      const response = await rnvProxyPetition(
        mode_dev,
        1,
        "GET",
        WsdlDiaconiaGDIPRUS01,
        `${PATH}?numeTran=${numeTran}`,
        {},
      );
      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL CONSULTAR EL ESTADO DE LA TRANSACCIÓN");
    }
  };

  const get_Agencies = async () => {
    try {
      const { METHOD, PATH } = PathsRnvMServices.GET_ListarAgencias;
      const response = await rnvProxyPetition(
        mode_dev,
        1,
        "GET",
        WsdlDiaconiaGDIPRUS01,
        `${PATH}?Metodo=${METHOD}`,
        {},
      );
      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REALIZAR LA CONSULTA DE AGENCIAS");
    }
  };

  const post_Transfers = async ({
    cuentaDestino,
    cuentaOrigen,
    estado,
    fechaFin,
    fechaInicio,
    numeroTransaccion,
    teconComd,
    teconPref,
  }: PostTransfers) => {
    try {
      const { PATH } = PathsRnvMServices.POST_Transfers;
      const bodyPost: PostTransfers = {
        cuentaDestino: cuentaDestino ? cuentaDestino : null,
        cuentaOrigen: cuentaOrigen ? cuentaDestino : null,
        estado: estado ? estado : null,
        fechaFin,
        fechaInicio,
        numeroTransaccion: numeroTransaccion ? numeroTransaccion : null,
        teconComd: teconComd ?? 0,
        teconPref: teconPref ?? 0,
      };
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, bodyPost);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL CONSULTAR LAS TRANSFERENCIAS");
    }
  };

  const post_SavingAccounts = async ({ nombreCliente, numeroCuenta, numeroDocumento }: PostSavingAccounts) => {
    try {
      const { PATH } = PathsRnvMServices.POST_SavingAccounts;
      const bodyPost: PostSavingAccounts = {
        nombreCliente: nombreCliente ? nombreCliente : null,
        numeroCuenta: numeroCuenta ? numeroCuenta : null,
        numeroDocumento: numeroDocumento ? numeroDocumento : null,
      };
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, bodyPost);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL BUSCAR LA CAJA DE AHORRO");
    }
  };

  const post_PendingTransactionRegister = async (body: PostRegisterPendingTransaction) => {
    try {
      const { PATH } = PathsRnvMServices.POST_PendingTransactionRegister;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REGISTRAR LA TRANSACCION PENDIENTE");
    }
  };

  const post_PendingTransactionSearch = async (body: PostSearchPendingTransactions) => {
    try {
      const { PATH } = PathsRnvMServices.POST_PendingTransactionSearch;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL BUSCAR TRANSACCIONES PENDIENTES");
    }
  };

  const post_PendingTransactionDetail = async (body: PostPendingTransactionDetail) => {
    try {
      const { PATH } = PathsRnvMServices.POST_PendingTransactionDetail;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL OBTENER EL DETALLE DE LA TRANSACCION PENDIENTE");
    }
  };

  const post_PendingTransactionUpdate = async (body: PostUpdatePendingTransactionState) => {
    try {
      const { PATH } = PathsRnvMServices.POST_PendingTransactionUpdate;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL ACTUALIZAR LA TRANSACCION PENDIENTE");
    }
  };

  const post_Concepts = async ({ camaraCodigo, etapa }: PostConcepts) => {
    try {
      const { PATH } = PathsRnvMServices.POST_Concepts;
      const bodyPost: PostConcepts = {
        etapa,
        camaraCodigo: camaraCodigo ? camaraCodigo : null,
      };
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, bodyPost);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL CONSULTAR LOS CONCEPTOS");
    }
  };

  const post_Catalogs = async () => {
    try {
      const { PATH } = PathsRnvMServices.POST_Catalogs;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, {});

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL CARGAR LOS CATÁLOGOS");
    }
  };

  const post_SearchCustomers = async ({ ci, extension, tipoDocumento }: PostSearchCustomers) => {
    try {
      const { PATH } = PathsRnvMServices.POST_SearchCustomers;
      const bodyPost: PostSearchCustomers = {
        ci,
        extension: extension ? extension : null,
        tipoDocumento,
      };
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, bodyPost);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL BUSCAR CLIENTES");
    }
  };

  const post_UnusualSave = async (body: PostUnusualSave) => {
    try {
      const { PATH } = PathsRnvMServices.POST_UnusualSave;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL GUARDAR CLIENTE INUSUAL");
    }
  };

  const post_FinancialSave = async (body: PostFinancialSave) => {
    try {
      const { PATH } = PathsRnvMServices.POST_FinancialSave;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL GUARDAR USUARIO FINANCIERO");
    }
  };

  const post_Evaluation = async (body: PostEvaluation) => {
    try {
      const { _enabled, ...payload } = body;
      const { PATH } = PathsRnvMServices.POST_Evaluation;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, payload);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL EVALUAR EL IMPORTE");
    }
  };

  const post_RegisterSmurfing = async (body: PostRegisterSmurfing) => {
    try {
      const { PATH } = PathsRnvMServices.POST_RegisterSmurfing;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REGISTRAR EL PITUFEO");
    }
  };

  const post_RegisterPCC01 = async (body: PostRegisterFormPCC01) => {
    try {
      const { PATH } = PathsRnvMServices.POST_RegisterPCC01;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL REGISTRAR EL FORMULARIO PCC01");
    }
  };

  /* const post_SendACH = async (body: PostSendACH) => {
    try {
      const { PATH } = PathsRnvMServices.POST_Evaluation;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL ENVIAR DATOS A ACH");
    }
  }; */

  const post_SendACH = async (body: PostSendACH) => {
    try {
      const { PATH } = PathsRnvMServices.POST_SendACH;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, body);

      // Local debug:
      // const url = "http://192.168.135.32:5177/api/01.ProcesosUsuales/Api01ACHTransferencia/_@EnviarAsync";
      // const response = await fetch(url, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(body),
      // });
      // if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      // return await response.json();

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL ENVIAR DATOS A ACH");
    }
  };

  const post_StatusACH = async ({ traceNumber }: PostStatusACH) => {
    try {
      const { PATH } = PathsRnvMServices.POST_StatusACH;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, {
        traceNumber,
      });

      // Local debug:
      // const url = "http://192.168.135.32:5177/api/01.ProcesosUsuales/Api01ACHTransferencia/_@ConsultarEstado";
      // const response = await fetch(url, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ traceNumber }),
      // });
      // if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      // return await response.json();

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL CONSULTAR EL ESTADO A ACH");
    }
  };

  const post_RefreshCore = async ({ traceNumber, numeroTransaccion, usuarioOperacion }: PostRefreshCore) => {
    try {
      const { PATH } = PathsRnvMServices.POST_RefreshCore;
      const response = await rnvProxyPetition(mode_dev, 1, "POST", WsdlDiaconiaGDIPRUS01, `${PATH}`, {
        traceNumber,
        numeroTransaccion,
        usuarioOperacion,
      });

      // Local debug:
      // const url = "http://192.168.135.32:5177/api/01.ProcesosUsuales/Api01ACHTransferencia/_@ActualizarCore";
      // const response = await fetch(url, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ traceNumber, numeroTransaccion, usuarioOperacion }),
      // });
      // if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      // return await response.json();

      if (!response) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) throw error;
      throw new Error("ERROR AL ACTUALIZAR LOS DATOS EN EL CORE");
    }
  };

  /* const post_Catalogs = async () => {
    try {
      const url = "http://192.168.135.32:5177/api/01.ProcesosUsuales/Api01PCCCatalogos/_@InicializarCatalogos";

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // agrega aquí Authorization si lo necesitas
          // "Authorization": "Bearer TOKEN"
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();

      return data;
    } catch (error: unknown) {
      console.error("Error en fetch:", error);
      throw new Error("ERROR AL ACTUALIZAR LOS DATOS EN EL CORE");
    }
  }; */

  return {
    get_GeneralParams,
    get_CustomerDetails,
    get_StatusTransaction,
    get_Agencies,
    post_Transfers,
    post_PendingTransactionRegister,
    post_PendingTransactionSearch,
    post_PendingTransactionDetail,
    post_PendingTransactionUpdate,
    post_SavingAccounts,
    post_Concepts,
    post_Catalogs,
    post_SearchCustomers,
    post_UnusualSave,
    post_FinancialSave,
    post_Evaluation,
    post_SendACH,
    post_StatusACH,
    post_RefreshCore,
    post_RegisterSmurfing,
    post_RegisterPCC01,
  };
};
