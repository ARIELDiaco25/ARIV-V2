import { Form, type FormInstance } from "antd";
import { type Catalogs } from "../../hooks/useGetCatalogs";
import { RnvLoading } from "../../../01.dynasty/components/UI/templates";
import { useEffect } from "react";
import { useViewTransition } from "../../hooks/useViewTransitions";
import { ViewPCCModal, type ViewPCCModalType } from "../../@types/views.types";
import { PCC01FormFields } from "./PCC01FormFields";
import type { PCC01ModalFormValues } from "../../interfaces/forms.type";
import { PCCQuestion } from "./PCCQuestion";

interface PCC01ModalProps {
  form: FormInstance<PCC01ModalFormValues>;
  view: ViewPCCModalType;
  catalogs: Catalogs;
  isLoading: boolean;
  onSetView: (view: ViewPCCModalType) => void;
}

export type ComponentPropsPCC = {
  form: FormInstance;
  catalogs: Catalogs;
  onSelectView?: (view: ViewPCCModalType) => void;
};

export const PCC01Modal = ({ form, onSetView, view, isLoading, catalogs }: PCC01ModalProps) => {
  const isHolder = Form.useWatch("inptPCCHolder", form);

  const { current, changeView, wrapperRef, contentRef, getWrapperStyle, getContentStyle } =
    useViewTransition<ViewPCCModalType>({
      initial: view,
      durationMs: 500,
      onChange: onSetView,
    });

  const views: Record<ViewPCCModalType, React.ComponentType<ComponentPropsPCC>> = {
    [ViewPCCModal.Pregunta]: PCCQuestion,
    [ViewPCCModal.Formulario]: PCC01FormFields,
  };
  const CurrentView = views[current];

  useEffect(() => {
    if (view !== current) {
      const dir = view > current ? "forward" : "back";
      changeView(view, dir);
    }
  }, [view]);

  console.log(isHolder);

  return (
    <RnvLoading rnv_Loading={isLoading}>
      <div ref={wrapperRef} style={getWrapperStyle()}>
        <div ref={contentRef} style={getContentStyle()}>
          <Form form={form}>
            {CurrentView && <CurrentView form={form} catalogs={catalogs} onSelectView={onSetView} />}
          </Form>
        </div>
      </div>
    </RnvLoading>
  );
};
