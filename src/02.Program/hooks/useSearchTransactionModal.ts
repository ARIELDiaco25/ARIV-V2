import { Form } from "antd";
import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";
import type { FormInstance } from "antd/lib/form";

interface UseHolderModalProps {
  type: ModalId;
  closeModal: () => void;
}

type UseHolderModalReturn = ModalConfig & {
  isLoading: boolean;
  form: FormInstance;
};
export const useSearchTransactionModal = ({ type, closeModal }: UseHolderModalProps): UseHolderModalReturn => {
  const [form] = Form.useForm();

  const handleClose = () => {
    closeModal();
  };

  return {
    open: type === MODAL_IDS.SEARCH,
    title: "Buscar Transacciones",
    rnv_typeEventModap: "rnv_reg",
    rnv_TextBtnSucc: "Buscar",
    width: 650,
    onCanc: handleClose,
    onSucc: () => {},
    isLoading: false,
    form,
  };
};
