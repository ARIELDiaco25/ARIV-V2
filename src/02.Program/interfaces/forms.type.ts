import type { Dayjs } from "dayjs";

export interface TransactionTypeFormValues {
  inptTransactionNumber: string;
  inptCamera: string;
  inptProduct: string;
  inptDate: Dayjs;
}

export interface SourceConfigurationFormValues {
  inptSourceAccount: string;
  inptSourceAmount: number;
  inptSourceCurrency: number;
  inptSourceExchange: string;
  inptSourceOriginFounds: string;
  inptSourceDestinationFounds: string;
  inptSourceDescription: string;
}

export interface TargetConfigurationFormValues {
  inptTargetBank: string;
  inptTargetAccountName: string;
  inptTargetCI: string;
  inptTargetCamera: string;
  inptTargetAccount: string;
  inptTargetAccountType: string;
}

export interface TransactionStatusFormValues {
  inptStatus: number;
  inptTrace: number;
  inptTransactionNumber: string;
  inptStatusACH: number;
  inptDescription: string;
}

export type RegisterTransactionFormValues = TransactionTypeFormValues &
  SourceConfigurationFormValues &
  TargetConfigurationFormValues &
  TransactionStatusFormValues;

export interface SearchSavingAccountsFormValues {
  inptName: string;
  inptDocumentNumber: string;
  inptAccount: string;
}

export interface SearchSectionFormValues {
  inptSearchDocument: string;
  inptSearchCI: string;
  inptSearchComplement: string;
  inptSearchExtent: string;
}

export interface InusualCustomerSectionFormValues {
  inptInusualCustomerType: number;
  inptInusualDocument: string;
  inptInusualCI: string;
  inptInusualComplement: string;
  inptInusualExtent: string;
  inptInusualName: string;
  inptInusualFirstLastName: string;
  inptInusualSecondLastName: string;
  inptInusualMarriedLastName: string;
  inptInusualMaritalStatus: string;
  inptInusualPhone: string;
  inptInusualNationality: number;
  inptInusualProfession: number;
  inptInusualCompany: string;
  inptInusualPrimaryAddress: string;
  inptInusualWorkAddress: string;
  inptInusualActivity: string;
  inptInusualPosition: string;
  inptInusualAgency: number;
  ipntInusualUser: string;
}

export interface FinancialCustomerSectionFormValues {
  inptFinancialCustomerType: number;
  inptFinancialDocument: number;
  inptFinancialCI: string;
  inptFinancialComplement: string;
  inptFinancialExtent: number;
  inptFinancialName: string;
  inptFinancialFirstLastName: string;
  inptFinancialSecondLastName: string;
  inptFinancialMaritalStatus: number;
  inptFinancialMarriedLastName: string;
  inptFinancialBirthDate: Dayjs;
  inptFinancialBirthPlace: string;
  inptFinancialNationality: number;
  inptFinancialAddress: string;
  inptFinancialPhone: string;
  inptFinancialZone: string;
  inptFinancialCity: string;
  inptFinancialCountry: number;
  inptFinancialProfession: number;
  inptFinancialActivity: string;
  inptFinancialActivityDescription: string;
  inptFinancialMonthlyIncome: string;
  inptFinancialWorkPlace: string;
  inptFinancialWorkAddress: string;
  inptFinancialWorkPhone: string;
  inptFinancialJobTitle: string;
  ipntFinancialStartDate: Dayjs;
  inptFinancialCompany: string;
  inptFinancialNit: string;
  inptFinancialCAEDEC: string;
  inptFinancialAgency: number;
  ipntFinancialUser: string;
}

export interface PCC01ModalFormValues {
  inptPCCHolder: boolean;
  inptPCCCustomerType: number;
  inptPCCDocument: number;
  inptPCCDocumentNumber: string;
  inptPCCComplement: string;
  inptPCCExtent: string;
  inptPCCName: string;
  inptPCCFirstLastName: string;
  inptPCCSecondLastName: string;
  inptPCCMaritalStatus: number;
  inptPCCMarriedLastName: string;
  inptPCCActivity: number;
  inptPCCPhone: string;
  inptPCCAddress: string;
  inptPCCZone: string;
  inptPCCCity: string;
  inptPCCCaedec: number;
  inptPCCProfession: string;
  inptPCCNationality: string;
  inptPCCResidence: string;
  inptPCCCompany: string;
  inptPCCAddressCompany: string;
}

export interface PCCSourceDestinationFormValues {
  inptPCCOriginFounds: string;
  inptPCCDestinationFounds: string;
}

export type RegisterTransactionWithPCCFormValues = Pick<
  RegisterTransactionFormValues,
  | "inptProduct"
  | "inptSourceDescription"
  | "inptSourceCurrency"
  | "inptSourceAmount"
  | "inptSourceOriginFounds"
  | "inptSourceDestinationFounds"
>;

export type ACHFormValues = Pick<
  RegisterTransactionFormValues,
  | "inptSourceAccount"
  | "inptTargetBank"
  | "inptTargetAccountType"
  | "inptTargetAccount"
  | "inptTargetAccountName"
  | "inptTargetCI"
  | "inptSourceCurrency"
  | "inptSourceAmount"
  | "inptSourceDescription"
  | "inptSourceOriginFounds"
  | "inptSourceDestinationFounds"
>;

export type SmurfingFormValues = Pick<
  RegisterTransactionFormValues,
  "inptProduct" | "inptSourceDescription" | "inptSourceOriginFounds" | "inptSourceDestinationFounds"
>;

export type PCC01FormValues = Pick<
  PCC01ModalFormValues,
  | "inptPCCName"
  | "inptPCCHolder"
  | "inptPCCFirstLastName"
  | "inptPCCSecondLastName"
  | "inptPCCMaritalStatus"
  | "inptPCCCustomerType"
  | "inptPCCDocument"
  | "inptPCCDocumentNumber"
  | "inptPCCComplement"
  | "inptPCCExtent"
  | "inptPCCActivity"
  | "inptPCCPhone"
  | "inptPCCAddress"
  | "inptPCCZone"
  | "inptPCCCity"
  | "inptPCCMarriedLastName"
  | "inptPCCCaedec"
  | "inptPCCProfession"
  | "inptPCCNationality"
  | "inptPCCResidence"
  | "inptPCCCompany"
  | "inptPCCAddressCompany"
>;
