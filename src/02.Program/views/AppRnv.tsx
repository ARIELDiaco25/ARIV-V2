import { useState } from "react";
import { useControlSession } from "../hooks/useControlSession";
import { useInfoInicializa } from "../../01.dynasty/hooks/03.Gtwy";
import { useInicializaContext } from "../../01.dynasty/hooks/context";
import { RnvBox, RnvLoading } from "../../01.dynasty/components/UI/templates";
import { ViewRenderer } from "./ViewRenderer";
import { RnvErrorPage } from "../../01.dynasty/components/UI/molecules";
import { useViewTransition } from "../hooks/useViewTransitions";
import type { PagesViewType } from "../@types/views.types";
import type { PendingTransactionDetail } from "../interfaces/data";

export const SESSION_TIME = 900000;

export const AppRnv = () => {
  const { current, changeView, wrapperRef, contentRef, getWrapperStyle, getContentStyle } = useViewTransition<number>({
    initial: 0,
    durationMs: 500,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pendingTransactionDetail, setPendingTransactionDetail] = useState<PendingTransactionDetail | null>(null);

  useControlSession({
    time: SESSION_TIME,
    onLogout: () => {
      window.location.href = "/Usuarios/LogOff";
    },
  });

  const { INFO_INICIALIZA_isLoading } = useInfoInicializa({
    CODI_MODU: import.meta.env.VITE_MODULE,
    CODI_SUBM: import.meta.env.VITE_SUBMODULE,
    CODI_PROG: import.meta.env.VITE_PROGRAM,
  });

  const { fichas, mensaje } = useInicializaContext();

  return (
    <RnvLoading rnv_Loading={INFO_INICIALIZA_isLoading || isLoading}>
      {fichas.length !== 0 ? (
        <div ref={wrapperRef} style={getWrapperStyle()}>
          <div ref={contentRef} style={getContentStyle()}>
            <ViewRenderer
              view={current as PagesViewType}
              onChangeView={(view) => {
                if (view === 0) {
                  setPendingTransactionDetail(null);
                }
                changeView(view);
              }}
              onContinuePending={(detail) => {
                setPendingTransactionDetail(detail);
                changeView(1);
              }}
              pendingTransactionDetail={pendingTransactionDetail}
              onViewLoading={(value) => setIsLoading(value)}
            />
          </div>
        </div>
      ) : (
        <RnvBox>
          <div className="w-100">
            <RnvErrorPage
              codeError="403"
              messError={mensaje?.status || "403"}
              descError={mensaje?.mensaje || "ACCESO NO AUTORIZADO - USUARIO NO AUTENTICADO"}
            />
          </div>
        </RnvBox>
      )}
    </RnvLoading>
  );
};
``;
