import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";

interface UseDetailsTransfersModalProps {
  type: ModalId;
  closeModal: () => void;
}

type UseDetailsTransfersModalReturn = ModalConfig;
export const useDetailsTransfersModal = ({
  closeModal,
  type,
}: UseDetailsTransfersModalProps): UseDetailsTransfersModalReturn => {
  const handleClose = () => {
    closeModal();
  };

  return {
    open: type === MODAL_IDS.DETAILS,
    title: "Generar Autorización",
    rnv_typeEventModap: "rnv_inf",
    rnv_TextBtnSucc: "Autorizar",
    onSucc: () => {},
    width: 650,
    onCanc: handleClose,
    isLoading: false,
  };
};
