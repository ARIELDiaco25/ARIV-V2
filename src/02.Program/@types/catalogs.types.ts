export const Validate = {
  OrigenDestino: 1,
  Documento: 2,
} as const;

export type ValidatorsType = (typeof Validate)[keyof typeof Validate];

export const DocumentType = {
  CI: 1,
  RUN: 2,
  Extranjero: 3,
  CPN: 4,
  RUC: 5,
  EE: 6,
  CPJ: 7,
  PR: 8,
  NIT: 9,
  CN: 10,
  LM: 11,
  BC: 12,
  GS: 13,
} as const;

export type DocumentTypeType = (typeof DocumentType)[keyof typeof DocumentType];

export const EstadoCivil = {
  Soltero: 1,
  Casado: 2,
  Viudo: 3,
  Divorciado: 4,
} as const;

export type EstadoCivilType = (typeof EstadoCivil)[keyof typeof EstadoCivil];
