export interface PostTransfers {
  fechaInicio: string;
  fechaFin: string;
  numeroTransaccion: string | null;
  cuentaOrigen: string | null;
  cuentaDestino: string | null;
  estado: string | null;
  teconPref: number;
  teconComd: number;
}

export interface PostSavingAccounts {
  numeroDocumento: string | null;
  numeroCuenta: string | null;
  nombreCliente: string | null;
}

export interface PostConcepts {
  etapa: number;
  camaraCodigo: number | null;
  _enabled?: boolean;
}

export interface PostSearchCustomers {
  tipoDocumento: number;
  ci: string;
  extension: string | null;
}

export interface PostUnusualSave {
  correlativo: null | number;
  tipoPersona: number;
  tipoDocumento: number;
  numeroDocumento: string;
  complemento: string;
  extension: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  apellidoCasada: string;
  estadoCivil: number;
  telefono: string;
  nacionalidad: string;
  profesion: number;
  empresa: string;
  direccionPrincipal: string;
  direccionLaboral: string;
  actividad: string;
  cargo: string;
  agencia: number;
  usuarioOperacion: string;
}

export interface PostFinancialSave {
  codigoUsuario: number;
  tipoDocumento: number;
  numeroDocumento: string;
  extension: string;
  nombreCompleto: string;
  fechaNacimiento: string;
  lugarNacimiento: string;
  estadoCivil: number;
  actividadEconomica: number;
  profesion: number;
  direccionDomicilio: string;
  telefono: string;
  plaza: number;
  agencia: number;
  lugarTrabajo: string;
  telefonoTrabajo: string;
  direccionTrabajo: string;
  cargoTrabajo: string;
  nit: string;
  categoriaCaedec: string;
  nacionalidad: string;
  tipoPersona: number;
  referenciasPersonales: string;
  nombreConyuge: string;
  descripcionActividad: string;
  ingresoMensual: number;
  fechaIngresoTrabajo: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  apellidoCasada: string;
  pais: number;
  ciudad: string;
  zona: string;
  usuarioOperacion: string;
}

export interface PostEvaluation {
  idTipoCliente: number;
  codigoCliente: number;
  moneda: number;
  importe: number;
  _enabled?: boolean;
}

export interface PostCustomerDetails {
  idTipoCliente: number;
  codigoCliente: number;
}

export interface PostStatusTransaction {
  numeTran: number;
  _enabled?: boolean;
}

export interface PostSendACH {
  referenceId: string;
  originator: {
    financialProduct: {
      productNumber: string;
      productTypeCode: string;
    };
  };
  receiver: {
    participantCode: string;
    financialProduct: {
      productTypeCode: string;
      productNumber: string;
      accountHolder: {
        fullName: string;
        identificationNumber: string;
      };
    };
  };
  transactionCurrencyCode: string;
  amount: number;
  reference: string;
  sof: string; // Source of Funds
  dof: string; // Destination of Funds
}

export interface PostStatusACH {
  traceNumber: string;
  _enabled: boolean;
}

export interface PostRefreshCore {
  traceNumber: string;
  numeroTransaccion: number;
  usuarioOperacion: string;
}

export interface PostRegisterPendingTransaction {
  cuentaOrigen: string;
  codigoCliente: number;
  nombreCliente: string;
  codigoBancoDestino: number;
  cuentaDestino: string;
  nombreDestino: string;
  documentoDestino: string;
  importe: number;
  moneda: number;
  tipoCambio: number;
  glosa: string;
  origenFondos: string;
  destinoFondos: string;
  jsonEnviado: string;
  codigoAgencia: number;
  usuario: string;
}

export interface PostSearchPendingTransactions {
  estadoProceso: number | null;
}

export interface PostPendingTransactionDetail {
  obaTranPendCodiIden: number;
}

export interface PostUpdatePendingTransactionState {
  obaTranPendCodiIden: number;
  estadoProceso: number;
  marcaBaja: number;
  numeroTransaccion?: number;
  traceNumber?: string;
  numeroAutorizacion?: number;
  estadoAch?: number;
  estadoAutorizacion?: number;
  ultimoPaso: string;
  descripcionError?: string;
  jsonRespAch?: string;
  jsonRespCore?: string;
  usuario: string;
}

export interface PostRegisterSmurfing {
  idTipoCliente: number;
  codigoCliente: number;
  moduloOrigen: number;
  numeroOperacion: string;
  numeroTransaccion: string;
  numeroCaja: number;
  prefijo: number;
  correlativo: number;
  descripcionOperacion: string;
  moneda: number;
  importeOriginal: number;
  tipoCambio: number;
  importeUsd: number;
  plaza: number;
  agencia: number;
  usuarioOperacion: string;
  origenFondos: string;
  destinoFondos: string;
}

export interface PostRegisterFormPCC01 {
  idTipoCliente: number;
  codigoCliente: number;
  moduloOrigen: number;
  numeroOperacion: string;
  numeroTransaccion: string;
  numeroCaja: number;
  prefijo: number;
  correlativo: number;
  descripcionOperacion: string;
  moneda: number;
  importeOriginal: number;
  tipoCambio: number;
  importeUsd: number;
  plaza: number;
  agencia: number;
  usuarioOperacion: string;
  origenFondos: string;
  destinoFondos: string;
  registrarPersonaAuxiliar: boolean;
  personaAuxiliar: {
    tipoPersona: number;
    nombreCompleto: string;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    documentoIdentidad: string;
    nit: string;
    categoriaCaedec: string;
    descripcionActividad: string;
    estadoCivil: number;
    direccion: string;
    zona: string;
    telefono: string;
    apellidoCasada: string;
    ciudad: string;
    correoElectronico: string;
    ocupacionConyuge: string;
    nombreConyuge: string;
  } | null;
}
