export interface Transfer {
  numeroTransaccion: number;
  fecha: string;
  estado: number;
  cuentaOrigen: string;
  nombreUsuario: string;
  glosa: string;
  importe: number;
  cuentaDestino: number | null;
  concepto: string;
  bancoDestino: string;
  bancoOrigen: string;
}

export interface SavingAccounts {
  numeroCuenta: string;
  codigoAgencia: number;
  tipoCaja: number;
  moneda: number;
  manejo: number;
  saldoActual: number;
  saldoAnterior: number;
  saldoDisponible: number;
  fechaApertura: string;
  fechaUltimoMovimiento: string;
  estadoCuenta: number;
  codigoCliente: number;
  nombreCliente: string;
  numeroDocumento: string;
  numeroRuc: string;
  tipoPersona: number;
  estadoCliente: number;
}

export interface Concepts {
  codigo: number;
  descripcion: string;
  abreviatura: string;
}

export interface Activity {
  codigo: number;
  descripcion: string;
  categoria: string;
}

export interface Validator {
  prefijo: number;
  correlativo: number;
  abreviatura: string;
}

export interface Customer {
  tipo: string;
  idTipoCliente: number;
  documentoIdentidad: string;
  codigoCliente: number;
  nombreCompleto: string;
  tipoDocumento: number;
  tipoPersona: number;
  plaza: number;
  agencia: number;
}

export interface Evaluation {
  codigo: string;
  mensaje: string;
  requierePcc: boolean;
  motivo: string;
  idTipoCliente: number;
  codigoCliente: number;
  moneda: number;
  importeOriginal: number;
  tipoCambio: number;
  importeUsd: number;
  umbralUsd: number;
  diasVentana: number;
  fechaProceso: string;
  fechaDesde: string;
  acumuladoAnteriorUsd: number;
  acumuladoTotalUsd: number;
}

export interface CustomerData {
  codigo: string;
  mensaje: string;
  tipo: string;
  idTipoCliente: number;
  codigoCliente: number;
  tipoDocumento: number;
  tipoDocumentoDescripcion: string;
  documentoIdentidad: string;
  nombreCompleto: string;
  tipoPersona: number;
  tipoPersonaDescripcion: string;
  fechaNacimiento: string;
  estadoCivil: number;
  estadoCivilDescripcion: string;
  nacionalidad: string;
  profesion: number;
  profesionDescripcion: string;
  actividadEconomica: number;
  actividadEconomicaDescripcion: string;
  descripcionActividad: string;
  ingresoMensual: number;
  direccionDomicilio: string;
  ciudadDomicilio: number;
  ciudadDescripcion: string;
  zona: string;
  telefono: string;
  celular: string;
  email: string;
  lugarTrabajo: string;
  direccionTrabajo: string;
  cargoTrabajo: string;
  nit: string;
  categoriaCaedec: number;
  ciudad: string;
  pais: number | null;
  nombres: string;
  primerNombre: string;
  segundoNombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  apellidoCasada: string;
  plaza: number;
  plazaDescripcion: string;
  agencia: number;
  agenciaDescripcion: string;
  telefonoTrabajo: string;
  empresaTrabajo: string;
  cargoTrabajoCodigo: number;
  ubicacionDomicilio: string;
  referenciaDomicilio: string;
  internoTrabajo: string;
  ciudadTrabajo: number | null;
  ubicacionTrabajo: string;
  referenciaTrabajo: string;
  fechaIngresoTrabajo: string;
  oficialCuenta: string | null;
  tiempoResidencia: string | null;
  nivelEducacion: number;
  dependientes: number;
  rubro: number;
  sectorEconomico: number;
  actividad: number;
  claseCliente: number;
}

export interface StatusTransactionAuth {
  codigo: string;
  estado: number;
  resultado: string;
}

export interface ResponseACH {
  codigo: string;
  mensaje: string;
  traceNumber: string;
  referenceId: string;
  raw: {
    data: {
      traceNumber: string;
    };
    pagination: number | null;
    errorCode: number;
    descErrorCode: string;
  };
}

export interface ResponseStatusACH {
  codigo: string;
  mensaje: string;
  traceNumber: string;
  numeroTransaccion: number;
  numeroOperacion: string;
  fecha: string;
  estado: number;
  estadoDescripcion: string;
  cuentaOrigen: string;
  cuentaDestino: string;
  importe: number;
}

export interface ResponseRefreshCore {
  codigo: string;
  mensaje: string;
  traceNumber: string;
  numeroTransaccion: number;
  numeroOperacion: string;
  estado: number;
  filasTetrn: number;
  filasCatrn: number;
}

export interface ResponseSmurfing {
  codigo: string;
  mensaje: string;
  idTipoCliente: number;
  codigoCliente: number;
  documentoIdentidad: string;
  nombreCompleto: string;
  numeroOperacion: string;
  numeroTransaccion: string;
  importeUsd: number;
  numeroFormulario: number;
  filasAfectadas: number;
}

export interface ResponsePCC01 {
  codigo: string;
  mensaje: string;
  numeroFormulario: number;
  filasUifou: number;
  filasUidpe: number;
  filasUitrpActualizadas: number;
}

export interface StatusTransactionData {
  estadoActual: string;
  traceNumber: string;
  numeroTransaccion: string;
  estadoACH: string;
  descripcion: string;
}

export interface PendingTransaction {
  obaTranPendCodiIden: number;
  cuentaOrigen: string;
  cuentaDestino: string;
  importe: number;
  estadoProceso: number;
  traceNumber: string | null;
}

export interface PendingTransactionDetail extends PendingTransaction {
  codigoCliente: number;
  nombreCliente: string;
  codigoBancoDestino: number;
  nombreDestino: string;
  documentoDestino: string;
  moneda: number;
  tipoCambio: number;
  glosa: string;
  origenFondos: string;
  destinoFondos: string;
  jsonEnviado: string;
}

export interface ResponsePendingTransactionRegister {
  codigo: string;
  mensaje: string;
  obaTranPendCodiIden: number;
}

export interface ResponsePendingTransactionUpdate {
  codigo: string;
  mensaje: string;
  obaTranPendCodiIden: number;
  estadoProceso: number;
  marcaBaja: number;
}

export interface Agency {
  admAgenRegiCodiIden: number;
  admAgenRegiCodiAgen: number;
  admAgenRegiDescAgen: string;
  admAgenRegiCodiDepa: number;
  admAgenRegiCodiProv: number;
  admAgenRegiCodiCiud: number;
  admAgenRegiCodiZona: number;
  admAgenRegiCodiSucu: number;
  admAgenRegiMarcCent: string;
  admAgenRegiDireAgen: string;
  admAgenRegiAmbiGeog: number;
  admAgenRegiMarcBaja: number;
  admAgenRegiFechRegi: string;
  admAgenRegiHoraRegi: string;
  admAgenRegiUsuaRegi: string;
  admAgenRegiFechModi: string | null;
  admAgenRegiHoraModi: string | null;
  admAgenRegiUsuaModi: string | null;
  admAgenRegiCoorLati: number;
  admAgenRegiCoorLong: number;
}
