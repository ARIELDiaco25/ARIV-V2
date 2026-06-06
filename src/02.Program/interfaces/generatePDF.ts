export interface GenerateACHBody {
  numeroTransaccion: string;
  traceNumber: string;
  cuentaOrigen: string;
  cuentaDestino: string;
  nombreDestino: string;
  bancoDestino: string;
  moneda: string;
  importe: string;
  glosa: string;
  origenFondos: string;
  destinoFondos: string;
  estadoDescripcion: string;
  usuarioOperacion: string;
  header?: GeneratePDFHeader;
}

export interface GeneratePDFHeader {
  logoUrl?: string;
  entidad?: string;
  nit?: string;
  emitidoPor?: string;
  agencia?: string;
  modulo?: string;
}

export interface GeneratePDFPersonInfo {
  nombreCompleto: string;
  tipoPersona: string;
  tipoDocumento: string;
  documentoIdentidad: string;
  estadoCivil: string;
  profesion: string;
  actividadEconomica: string;
  nacionalidad: string;
  paisResidencia: string;
  ciudad: string;
  telefonos: string;
  direccion: string;
  zona: string;
  empresaTrabajo: string;
  cargo: string;
  direccionTrabajo: string;
}

export interface GeneratePCCBody extends GeneratePDFPersonInfo {
  razonSocial: string;
  fecha: string;
  numeroFormulario: string;
  nit: string;
  ciudadAgencia: string;
  direccionAgencia: string;
  agencia: string;
  dineroPropio: string;
  beneficiarioEconomico?: Partial<GeneratePDFPersonInfo>;
  tipoTransaccion: string;
  importeUsd: string;
  numeroTransaccion: string;
  importeOriginal: string;
  lugar: string;
  diaMes: string;
  modulo: string;
  cuentaOrigen: string;
  cuentaDestino: string;
  origenFondos: string;
  destinoFondos: string;
  funcionarioReceptor: string;
  funcionarioSupervisor: string;
}
