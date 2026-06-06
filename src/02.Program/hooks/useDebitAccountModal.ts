import { Form } from "antd";
import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";
import type { FormInstance } from "antd/lib/form";
import { useSearchSavingAccounts } from "./useSearchSavingAccounts";
import { useEffect, useState } from "react";
import type { SearchSavingAccountsFormValues } from "../interfaces/forms.type";
import type { SavingAccounts } from "../interfaces/data";

interface UseDebitAccountModalProps {
  type: ModalId;
  closeModal: () => void;
  onError?: (message: string) => void;
}

type UseDebitAccountModalReturn = ModalConfig & {
  isLoading: boolean;
  form: FormInstance;
  savingAccounts: SavingAccounts[];
};

export const useDebitAccountModal = ({
  type,
  closeModal,
  onError,
}: UseDebitAccountModalProps): UseDebitAccountModalReturn => {
  const open = type === MODAL_IDS.DEBIT_ACCOUNT;

  const [form] = Form.useForm<SearchSavingAccountsFormValues>();

  const [displayData, setDisplayData] = useState<SavingAccounts[]>([]);

  const [name, setName] = useState<string | null>(null);
  const [document, setDocument] = useState<string | null>(null);
  const [account, setAccount] = useState<string | null>(null);

  const { savingAccounts, savingAccounts_isFetching, savingAccounts_isLoading } = useSearchSavingAccounts({
    nombreCliente: name,
    numeroCuenta: account,
    numeroDocumento: document,
  });

  const isLoading = savingAccounts_isLoading || savingAccounts_isFetching;

  const handleSuccess = async () => {
    try {
      await form.validateFields();
      const values = form.getFieldsValue();
      console.log(values);
      setName(values.inptName || null);
      setAccount(values.inptAccount || null);
      setDocument(values.inptDocumentNumber || null);
    } catch (error) {
      onError?.("INGRESE AL MENOS UN CRITERIO DE BÚSQUEDA");
    }
  };
  const handleClose = () => {
    closeModal();
  };

  useEffect(() => {
    if (!open) {
      form.resetFields();
      setDisplayData([]);
      setName(null);
      setAccount(null);
      setDocument(null);
    }
  }, [open]);

  useEffect(() => {
    if (!savingAccounts_isLoading && !savingAccounts_isFetching) {
      setDisplayData(savingAccounts);
    }
  }, [savingAccounts_isLoading, savingAccounts_isFetching]);

  return {
    open: type === MODAL_IDS.DEBIT_ACCOUNT,
    title: "Débito en Cuenta",
    rnv_typeEventModap: "rnv_reg",
    rnv_TextBtnSucc: "Buscar",
    width: 650,
    onCanc: handleClose,
    onSucc: handleSuccess,
    isLoading,
    form,
    savingAccounts: displayData,
  };
};
