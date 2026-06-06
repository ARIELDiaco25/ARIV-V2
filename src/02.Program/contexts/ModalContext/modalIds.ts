export const MODAL_IDS = {
  SEARCH: "SEARCH",
  DEBIT_ACCOUNT: "DEBIT_ACCOUNT",
  AUTHORIZATION: "AUTHORIZATION",
  CLIENT: "CLIENT",
  DETAILS: "DETAILS",
  PCC01: "PCC01",
} as const;

export type ModalId = (typeof MODAL_IDS)[keyof typeof MODAL_IDS];
