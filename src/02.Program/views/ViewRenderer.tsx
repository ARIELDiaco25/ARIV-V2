import type React from "react";
import { RnvErrorPage } from "../../01.dynasty/components/UI/molecules";
import { PagesView, type PagesViewType } from "../@types/views.types";
import { Home } from "../components/pages/Home";
import { RequestForm } from "../components/pages/RequestForm";
import type { PendingTransactionDetail } from "../interfaces/data";

interface ViewRendererProps {
  view: PagesViewType;
  onChangeView: (view: PagesViewType) => void;
  onContinuePending: (detail: PendingTransactionDetail) => void;
  pendingTransactionDetail: PendingTransactionDetail | null;
  onViewLoading: (loading: boolean) => void;
}

type ViewProps = {
  view: PagesViewType;
  onChangeView: (view: PagesViewType) => void;
  onContinuePending: (detail: PendingTransactionDetail) => void;
  pendingTransactionDetail: PendingTransactionDetail | null;
  onViewLoading: (loading: boolean) => void;
};

const views: Record<PagesViewType, React.ComponentType<ViewProps>> = {
  [PagesView.Home]: Home,
  [PagesView.RequestForm]: RequestForm,
};

export const ViewRenderer = ({
  view,
  onChangeView,
  onContinuePending,
  pendingTransactionDetail,
  onViewLoading,
}: ViewRendererProps) => {
  const Component = views[view];

  if (!Component) {
    return (
      <RnvErrorPage
        codeError="403"
        messError="Recurso no encontrado: vista inexistente"
        descError="Contactese a la Jefatura de Mantenimiento de Sistemas"
      />
    );
  }

  return (
    <Component
      view={view}
      onChangeView={onChangeView}
      onContinuePending={onContinuePending}
      pendingTransactionDetail={pendingTransactionDetail}
      onViewLoading={onViewLoading}
    />
  );
};
