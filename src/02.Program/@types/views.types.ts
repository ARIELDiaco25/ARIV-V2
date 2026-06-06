export const PagesView = {
  Home: 0,
  RequestForm: 1,
} as const;

export type PagesViewType = (typeof PagesView)[keyof typeof PagesView];

export const ViewClientModal = {
  Buscar: 1,
  UsuarioFinanciero: 2,
  UsuarioInusual: 3,
  PCC01: 4,
  OrigenDestino: 5,
  Botones: 6,
} as const;

export type ViewClientModalType = (typeof ViewClientModal)[keyof typeof ViewClientModal];

export const ViewPCCModal = {
  Pregunta: 1,
  Formulario: 2,
} as const;

export type ViewPCCModalType = (typeof ViewPCCModal)[keyof typeof ViewPCCModal];
