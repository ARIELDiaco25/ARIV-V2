import { Form, type FormInstance } from "antd";
import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";
import { useEffect, useState } from "react";
import { ViewClientModal, type ViewClientModalType } from "../@types/views.types";
import type {
  FinancialCustomerSectionFormValues,
  InusualCustomerSectionFormValues,
  SearchSectionFormValues,
} from "../interfaces/forms.type";
import { useSearchCustomers } from "./useSearchCustomers";
import type { Customer } from "../interfaces/data";
import { useSaveCustomer } from "./useSaveCustomer";
import { DocumentType } from "../@types/catalogs.types";

interface UseClientModalProps {
  type: ModalId;
  closeModal: () => void;
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

export type CustomerMainForm = FormsModal;

export interface FormsModal {
  searchForm: FormInstance<SearchSectionFormValues>;
  financialForm: FormInstance<FinancialCustomerSectionFormValues>;
  unusualForm: FormInstance<InusualCustomerSectionFormValues>;
  pcc01Form: FormInstance;
  sourceDestinationForm: FormInstance;
}

type UseClientModalReturn = ModalConfig & {
  form: FormsModal;
  isLoading: boolean;
  view: ViewClientModalType;
  customers: Customer[];
  searchValues: SearchSectionFormValues | null;
  onSetView: (view: ViewClientModalType) => void;
};

export const useClientModal = ({ closeModal, type, onError, onSuccess }: UseClientModalProps): UseClientModalReturn => {
  const open = type === MODAL_IDS.CLIENT;
  const { onSaveInusualCustomer, onSaveFinancialCustomer, isLoading: isLoadingSaveCustomer } = useSaveCustomer();

  const [searchForm] = Form.useForm<SearchSectionFormValues>();
  const [financialForm] = Form.useForm();
  const [unusualForm] = Form.useForm<InusualCustomerSectionFormValues>();
  const [pcc01Form] = Form.useForm();
  const [sourceDestinationForm] = Form.useForm();

  const [view, setView] = useState<ViewClientModalType>(ViewClientModal.Buscar);
  const [currentWidth, setCurrentWidth] = useState<number>(750);

  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [displayDataSearch, setDisplayDataSearch] = useState<Customer[]>([]);
  const [documentType, setDocumentType] = useState<number>(0);
  const [documentNumber, setDocumentNumber] = useState<string>("");
  const [documentExtention, setDocumentExtention] = useState<string | null>(null);
  const [searchValues, setSearchValues] = useState<SearchSectionFormValues | null>(null);

  const { customers, customers_isLoading, customers_isFetching, customers_error } = useSearchCustomers({
    ci: documentNumber,
    extension: documentExtention,
    tipoDocumento: documentType,
  });

  const isLoading = customers_isLoading || customers_isFetching || isLoadingSaveCustomer;

  const getTitle: Record<ViewClientModalType, string> = {
    [ViewClientModal.Buscar]: "Identificación",
    [ViewClientModal.UsuarioFinanciero]: "Usuario Financiero",
    [ViewClientModal.UsuarioInusual]: "Usuario Inusual",
    [ViewClientModal.PCC01]: "Formulario PCC01",
    [ViewClientModal.OrigenDestino]: "Origen / Destino de fondos",
    [ViewClientModal.Botones]: "Crear un usuario",
  };

  const getTextButton: Record<ViewClientModalType, string> = {
    [ViewClientModal.Buscar]: "Buscar",
    [ViewClientModal.UsuarioFinanciero]: "Registrar Usuario Financiero",
    [ViewClientModal.UsuarioInusual]: "Registrar Usuario Inusual",
    [ViewClientModal.PCC01]: "Formulario PCC01",
    [ViewClientModal.OrigenDestino]: "Origen / Destino de fondos",
    [ViewClientModal.Botones]: "Guardar",
  };

  const getEvent: Record<ViewClientModalType, "rnv_reg" | "rnv_edi" | "rnv_baj" | "rnv_inf" | "rnv_dyna"> = {
    [ViewClientModal.Buscar]: "rnv_reg",
    [ViewClientModal.UsuarioFinanciero]: "rnv_reg",
    [ViewClientModal.UsuarioInusual]: "rnv_reg",
    [ViewClientModal.PCC01]: "rnv_inf",
    [ViewClientModal.OrigenDestino]: "rnv_inf",
    [ViewClientModal.Botones]: "rnv_inf",
  };

  const getSize: Record<ViewClientModalType, number> = {
    [ViewClientModal.Buscar]: 750,
    [ViewClientModal.UsuarioFinanciero]: 1000,
    [ViewClientModal.UsuarioInusual]: 750,
    [ViewClientModal.PCC01]: 750,
    [ViewClientModal.OrigenDestino]: 750,
    [ViewClientModal.Botones]: 550,
  };

  const handleSuccessSearch = async () => {
    try {
      await searchForm.validateFields();
      const values = searchForm.getFieldsValue();
      console.log(values);
      const doc = `${values.inptSearchComplement ? values.inptSearchComplement : ""}${values.inptSearchExtent ? values.inptSearchExtent : ""}`;
      setHasSearched(true);
      setDocumentType(Number(values.inptSearchDocument));
      setDocumentNumber(
        Number(values.inptSearchDocument) === DocumentType.Extranjero
          ? `E-${values.inptSearchCI}`
          : values.inptSearchCI,
      );
      setDocumentExtention(doc || null);
      setSearchValues(values);
    } catch (error) {
      onError?.("DEBE DE LLENAR LOS CAMPOS OBLIGATORIOS PARA REALIZAR LA BÚSQUEDA");
    }
  };

  const handleSuccessFinancial = async () => {
    try {
      await financialForm.validateFields();
      const values = financialForm.getFieldsValue();
      console.log("valores de usuario financiero", values);
      const response = await onSaveFinancialCustomer(values);
      console.log(response);
      if (!response.ok) {
        if (response.error.type === "VALIDATION_ERROR") {
          onError?.(response.error.message);
        } else {
          onError?.("ERROR AL REGISTRAR EL CLIENTE, CONTACTE CON SOPORTE TÉCNICO");
        }
        return;
      }
      closeModal();
      financialForm.resetFields();
      onSuccess?.(`USUARIO ${response.name} REGISTRADO CORRECTAMENTE`);
    } catch (error) {
      onError?.("DEBE DE LLENAR LOS CAMPOS OBLIGATORIOS PARA REGISTRAR EL CLIENTE");
    }
  };
  const handleSuccessUnusual = async () => {
    try {
      await unusualForm.validateFields();
      const values = unusualForm.getFieldsValue();
      const response = await onSaveInusualCustomer(values);
      if (!response.ok) {
        if (response.error.type === "VALIDATION_ERROR") {
          onError?.(response.error.message);
        } else {
          onError?.("ERROR AL REGISTRAR EL CLIENTE, CONTACTE CON SOPORTE TÉCNICO");
        }
        return;
      }
      closeModal();
      unusualForm.resetFields();
      onSuccess?.(`USUARIO ${response.name} REGISTRADO CORRECTAMENTE`);
    } catch (error) {
      onError?.("DEBE DE LLENAR LOS CAMPOS OBLIGATORIOS PARA REGISTRAR EL CLIENTE");
    }
  };
  const handleSuccessPCC01 = () => {};
  const handleSuccessSourceDestination = () => {};
  const handleButtons = () => {};

  const handleSuccessByView: Record<ViewClientModalType, () => Promise<void> | void> = {
    [ViewClientModal.Buscar]: handleSuccessSearch,
    [ViewClientModal.UsuarioFinanciero]: handleSuccessFinancial,
    [ViewClientModal.UsuarioInusual]: handleSuccessUnusual,
    [ViewClientModal.PCC01]: handleSuccessPCC01,
    [ViewClientModal.OrigenDestino]: handleSuccessSourceDestination,
    [ViewClientModal.Botones]: handleButtons,
  };

  const handleClose = () => {
    if (view !== ViewClientModal.Buscar) {
      setView(ViewClientModal.Buscar);
      searchForm.resetFields();
      unusualForm.resetFields();
    }

    if (view === ViewClientModal.Buscar) {
      closeModal();
      searchForm.resetFields();
      unusualForm.resetFields();
    }
  };

  useEffect(() => {
    if (!open) {
      searchForm.resetFields();
      setDisplayDataSearch([]);
      setDocumentType(0);
      setDocumentNumber("");
      setDocumentExtention(null);
      setView(ViewClientModal.Buscar);
    }
  }, [open]);

  useEffect(() => {
    if (!customers_isLoading && !customers_isFetching && hasSearched) {
      setDisplayDataSearch(customers);
      setHasSearched(false);
      if (customers.length === 0) {
        setView(ViewClientModal.Botones);
      }
    }
  }, [customers_isLoading, customers_isFetching, hasSearched]);

  useEffect(() => {
    if (customers_error) {
      onError?.("ERROR EN LOS SERVICIOS, CONTÁCTESE CON SOPORTE TÉCNICO");
    }
  }, [customers_error]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentWidth(getSize[view]);
    }, 500);
    return () => clearTimeout(timeout);
  }, [view]);

  return {
    open: type === MODAL_IDS.CLIENT,
    title: getTitle[view],
    rnv_typeEventModap: getEvent[view],
    rnv_TextBtnSucc: getTextButton[view],
    onSucc: handleSuccessByView[view],
    width: currentWidth,
    onCanc: handleClose,
    isLoading: isLoading,
    customers: displayDataSearch,
    searchValues,
    form: {
      searchForm,
      financialForm,
      pcc01Form,
      sourceDestinationForm,
      unusualForm,
    },
    view,
    onSetView: setView,
  };
};
