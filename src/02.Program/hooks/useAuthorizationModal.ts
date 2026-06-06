import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";

interface UseAuthorizationModalProps {
  type: ModalId;
  closeModal: () => void;
}

type UseAuthorizationModalReturn = ModalConfig;

export const useAuthorizationModal = ({
  closeModal,
  type,
}: UseAuthorizationModalProps): UseAuthorizationModalReturn => {
  const handleClose = () => {
    closeModal();
  };

  return {
    open: type === MODAL_IDS.AUTHORIZATION,
    title: "Generar Autorización",
    rnv_typeEventModap: "rnv_reg",

    rnv_TextBtnSucc: "Autorizar",
    onSucc: () => {},
    width: 450,
    onCanc: handleClose,
    isLoading: false,
  };
};
