import type { FC } from "react";
import esES from "antd/locale/es_ES";
import type { IRnvSessionParams } from "../01.dynasty/interfaces";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConfigProvider, Modal, notification } from "antd";
import { useRenuevo } from "../01.dynasty/hooks/00.Dyna";
import { useInicializaContext } from "../01.dynasty/hooks/context";
import { RenuevoProvider } from "../01.dynasty/context";
import { ModalProvider } from "./contexts/ModalContext/ModalProvider";
import { RnvLayout } from "../01.dynasty/components/UI/templates";
import { RnvFooter, RnvHeader } from "../01.dynasty/components/UI/molecules";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { AppRnv } from "./views/AppRnv";
import "./Program.scss";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      gcTime: 1000 * 60 * 30,
    },
  },
});

export const Program: FC<IRnvSessionParams> = ({ renuevo }) => {
  const { webconf, session, proxyct, assetsr } = useRenuevo({ renuevo });
  const [rnv_mdl_GDIPRUS01, contextHolderModal] = Modal.useModal();
  const [rnv_ntf_GDIPRUS01, contextHolderNotif] = notification.useNotification();

  const updatedWebConf = {
    ...webconf,
    web_server: [
      ...webconf.web_server,
      {
        path: "https://cdevrenuevoms.diaconia.bo",
        alias: "cdevrenuevoo",
      },
    ],
  };

  const { infoPrograma } = useInicializaContext();

  if (import.meta.env.DEV) {
    session.KeyTokenCore = import.meta.env.VITE_TOKEN;

    /* session.UsuarioADCore = "jorge.aruquipa";
    session.CodigoClienteCore = "650679";
    session.CodigoCargoCore = "97";
    session.CodigoAgenciaCore = "201"; */

    /* session.UsuarioADCore = "jorge.aruquipa";
    session.CodigoClienteCore = "650679";
    session.CodigoCargoCore = "97";
    session.CodigoAgenciaCore = "201"; */

    /*     session.UsuarioADCore = "sergio.salcedo";
    session.CodigoClienteCore = "605091";
    session.CodigoCargoCore = "97";
    session.CodigoAgenciaCore = "201"; */
  }

  const mode: "devp" | "prod" = import.meta.env.PROD ? "prod" : "devp";

  return (
    <ConfigProvider locale={esES}>
      <QueryClientProvider client={queryClient}>
        <RenuevoProvider
          params={{
            session,
            webconf: updatedWebConf,
            proxyct,
            assetsr,
            modl_cx: rnv_mdl_GDIPRUS01,
            notf_cx: rnv_ntf_GDIPRUS01,
            mode_dev: mode,
            mode_dyn: mode,
          }}
        >
          <ModalProvider>
            <RnvLayout
              HeadChildrens={
                <RnvHeader
                  rnv_level1={infoPrograma.modulo}
                  rnv_level2={infoPrograma.subModulo}
                  rnv_Title={infoPrograma.programa}
                  rnv_v_progra={import.meta.env.VITE_APP_VERSION}
                />
              }
              BodyChildrens={<AppRnv />}
              FootChildrens={<RnvFooter />}
            />
          </ModalProvider>
        </RenuevoProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
      {contextHolderModal}
      {contextHolderNotif}
    </ConfigProvider>
  );
};
