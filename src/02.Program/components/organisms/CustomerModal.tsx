import { type FormInstance } from "antd";
import { RnvLoading } from "../../../01.dynasty/components/UI/templates";
import { ViewClientModal, type ViewClientModalType } from "../../@types/views.types";
import { SearchSection } from "./SearchSection";
import { FinancialCustomerSection } from "./FinancialCustomerSection";
import { SourceDestinationSection } from "./SourceDestinationSection";
import "./CustomerModal.scss";
import { useGetCatalogs, type Catalogs } from "../../hooks/useGetCatalogs";
import type { CustomerMainForm, FormsModal } from "../../hooks/useClientModal";
import type { Customer } from "../../interfaces/data";
import { InusualCustomerSection } from "./InusualCustomerSection";
import { ButtonSection } from "./ButtonSection";
import type { SearchSectionFormValues } from "../../interfaces/forms.type";
import { useViewTransition } from "../../hooks/useViewTransitions";
import { useEffect } from "react";
import { PCC01FormSection } from "./PCC01FormSection";

interface CustomerModalProps {
  form: CustomerMainForm;
  view: ViewClientModalType;
  dataSearch: Customer[];
  isLoading: boolean;
  searchValues: SearchSectionFormValues | null;
  onSelectView: (view: ViewClientModalType) => void;
}

export type ComponentProps = {
  form: FormInstance;
  forms: FormsModal;
  catalogs: Catalogs;
  dataSearch?: Customer[];
  searchValues?: SearchSectionFormValues | null;
  onSelectView?: (view: ViewClientModalType) => void;
};

export const CustomerModal = ({
  isLoading,
  form,
  onSelectView,
  view,
  dataSearch,
  searchValues,
}: CustomerModalProps) => {
  const { current, changeView, wrapperRef, contentRef, getWrapperStyle, getContentStyle } =
    useViewTransition<ViewClientModalType>({
      initial: view,
      durationMs: 500,
      onChange: onSelectView,
    });

  const formByView: Record<ViewClientModalType, FormInstance> = {
    [ViewClientModal.Buscar]: form.searchForm,
    [ViewClientModal.UsuarioFinanciero]: form.financialForm,
    [ViewClientModal.UsuarioInusual]: form.unusualForm,
    [ViewClientModal.PCC01]: form.pcc01Form,
    [ViewClientModal.OrigenDestino]: form.sourceDestinationForm,
    [ViewClientModal.Botones]: form.searchForm,
  };
  const currentForm = formByView[current];

  const views: Record<ViewClientModalType, React.ComponentType<ComponentProps>> = {
    [ViewClientModal.Buscar]: SearchSection,
    [ViewClientModal.UsuarioFinanciero]: FinancialCustomerSection,
    [ViewClientModal.UsuarioInusual]: InusualCustomerSection,
    [ViewClientModal.PCC01]: PCC01FormSection,
    [ViewClientModal.OrigenDestino]: SourceDestinationSection,
    [ViewClientModal.Botones]: ButtonSection,
  };
  const CurrentView = views[current];

  const { catalogs } = useGetCatalogs();

  useEffect(() => {
    if (view !== current) {
      const dir = view > current ? "forward" : "back";
      changeView(view, dir);
    }
  }, [view]);

  return (
    <RnvLoading rnv_Loading={isLoading}>
      <div ref={wrapperRef} style={getWrapperStyle()}>
        <div ref={contentRef} style={getContentStyle()}>
          {CurrentView && (
            <CurrentView
              form={currentForm}
              forms={form}
              catalogs={catalogs}
              dataSearch={dataSearch}
              onSelectView={onSelectView}
              searchValues={searchValues}
            />
          )}
        </div>
      </div>
    </RnvLoading>
  );
};
