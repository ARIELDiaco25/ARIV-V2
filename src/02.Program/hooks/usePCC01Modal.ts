import { Form, type FormInstance } from "antd";
import { MODAL_IDS, type ModalId } from "../contexts/ModalContext/modalIds";
import type { ModalConfig } from "../contexts/ModalContext/ModalShell";
import type { PCC01FormValues, PCC01ModalFormValues } from "../interfaces/forms.type";
import { ViewPCCModal, type ViewPCCModalType } from "../@types/views.types";
import { useEffect, useState } from "react";
import type { CustomerData } from "../interfaces/data";

interface UsePCC01ModalProps {
  type: ModalId;
  loadUser: CustomerData;
  closeModal: () => void;
  onSuccess?: () => void;
  onSuccessForm?: (data: PCC01FormValues) => void;
}

type UsePCC01ModalReturn = ModalConfig & {
  form: FormInstance<PCC01ModalFormValues>;
  view: ViewPCCModalType;
  isLoading: boolean;
  onSetView: (view: ViewPCCModalType) => void;
};

export const usePCC01Modal = ({
  type,
  loadUser,
  closeModal,
  onSuccessForm,
  onSuccess,
}: UsePCC01ModalProps): UsePCC01ModalReturn => {
  const [form] = Form.useForm();

  const [view, setView] = useState<ViewPCCModalType>(ViewPCCModal.Pregunta);
  const [currentWidth, setCurrentWidth] = useState<number>(750);

  const getTitle: Record<ViewPCCModalType, string> = {
    [ViewPCCModal.Pregunta]: "Titular de los fondos",
    [ViewPCCModal.Formulario]: "Formulario PCC-01",
  };

  const getTextButton: Record<ViewPCCModalType, string> = {
    [ViewPCCModal.Pregunta]: "Aceptar",
    [ViewPCCModal.Formulario]: "Registrar",
  };

  const getEvent: Record<ViewPCCModalType, "rnv_reg" | "rnv_edi" | "rnv_baj" | "rnv_inf" | "rnv_dyna"> = {
    [ViewPCCModal.Pregunta]: "rnv_reg",
    [ViewPCCModal.Formulario]: "rnv_reg",
  };

  const getSize: Record<ViewPCCModalType, number> = {
    [ViewPCCModal.Pregunta]: 450,
    [ViewPCCModal.Formulario]: 800,
  };

  const handleSuccess = async () => {
    try {
      if (view === ViewPCCModal.Pregunta) {
        const isHolder = form.getFieldValue("inptPCCHolder");

        if (isHolder) {
          // construye pccData desde loadUser
          const holderData: PCC01FormValues = {
            inptPCCHolder: true,
            inptPCCName: loadUser?.nombreCompleto ?? "",
            inptPCCFirstLastName: loadUser?.apellidoPaterno ?? "",
            inptPCCSecondLastName: loadUser?.apellidoMaterno ?? "",
            inptPCCMarriedLastName: loadUser?.apellidoCasada ?? "",
            inptPCCDocument: loadUser?.tipoDocumento ?? 1,
            inptPCCDocumentNumber: loadUser?.documentoIdentidad ?? "",
            inptPCCComplement: "",
            inptPCCExtent: "",
            inptPCCMaritalStatus: loadUser?.estadoCivil ?? 1,
            inptPCCCustomerType: 1,
            inptPCCPhone: loadUser?.celular ?? loadUser?.telefono ?? "",
            inptPCCAddress: loadUser?.direccionDomicilio ?? "",
            inptPCCZone: "",
            inptPCCCity: "",
            inptPCCCaedec: loadUser?.categoriaCaedec ?? 0,
            inptPCCActivity: loadUser?.actividadEconomica ?? 0,
            inptPCCAddressCompany: loadUser.direccionTrabajo ?? "",
            inptPCCCompany: loadUser.empresaTrabajo ?? "",
            inptPCCNationality: loadUser.nacionalidad ?? 0,
            inptPCCProfession: String(loadUser.profesion) ?? 0,
            inptPCCResidence: "",
          };

          onSuccessForm?.(holderData); // ← pccData en RequestForm
          onSuccess?.(); // ← setPccCompleted(true)
          closeModal();
        } else {
          setView(ViewPCCModal.Formulario);
        }
        return;
      }

      if (view === ViewPCCModal.Formulario) {
        await form.validateFields([
          "inptPCCName",
          "inptPCCFirstLastName",
          "inptPCCSecondLastName",
          "inptPCCMaritalStatus",
          "inptPCCCustomerType",
          "inptPCCDocument",
          "inptPCCDocumentNumber",
          "inptPCCComplement",
          "inptPCCExtent",
          "inptPCCActivity",
          "inptPCCPhone",
          "inptPCCAddress",
          "inptPCCZone",
          "inptPCCCity",
          "inptPCCCaedec",
          "inptPCCNationality",
          "inptPCCResidence",
          "inptPCCCompany",
          "inptPCCAddressCompany",
        ]);
        const values = form.getFieldsValue([
          "inptPCCHolder",
          "inptPCCName",
          "inptPCCFirstLastName",
          "inptPCCSecondLastName",
          "inptPCCMaritalStatus",
          "inptPCCCustomerType",
          "inptPCCDocument",
          "inptPCCDocumentNumber",
          "inptPCCComplement",
          "inptPCCExtent",
          "inptPCCActivity",
          "inptPCCPhone",
          "inptPCCAddress",
          "inptPCCZone",
          "inptPCCCity",
          "inptPCCMarriedLastName",
          "inptPCCCaedec",
          "inptPCCProfession",
          "inptPCCNationality",
          "inptPCCResidence",
          "inptPCCCompany",
          "inptPCCAddressCompany",
        ]);
        const auxiliaryData: PCC01FormValues = {
          ...values,
          inptPCCHolder: false,
        };
        console.log(auxiliaryData);
        onSuccessForm?.(auxiliaryData);
        onSuccess?.(); // ← falta esto
        closeModal();
        return;
      }
    } catch (error) {
      console.warn("aqui el error", error);
    }
  };

  const handleClose = () => {
    if (view === ViewPCCModal.Formulario) {
      setView(ViewPCCModal.Pregunta);
      return;
    }
    if (view === ViewPCCModal.Pregunta) {
      closeModal();
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentWidth(getSize[view]);
    }, 500);
    return () => clearTimeout(timeout);
  }, [view]);

  return {
    open: type === MODAL_IDS.PCC01,
    title: getTitle[view],
    rnv_typeEventModap: getEvent[view],
    rnv_TextBtnSucc: getTextButton[view],
    onSucc: handleSuccess,
    width: currentWidth,
    onCanc: handleClose,
    isLoading: false,
    view,
    form,
    onSetView: setView,
  };
};
