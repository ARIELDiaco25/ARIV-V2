declare module "libADMAUTO01/lib-admauto01" {
  import { FC } from "react";

  export interface I_propsRoot {
    context: RenuevoInitialState;
  }

  export interface I_propsLibAuto01 {
    paramAuto: I_AUTO_PARAM[];
    titleAuto?: string;
    loadgAuto: boolean;
    autoExist?: boolean;
    openModal: boolean;
    numeTrans: number;
    handleCloseModalAuto: (...args: any[]) => void;
    onAutoRegiTranscAuto: (...args: any[]) => void;
  }

  interface I_LIBADMAUTO01 {
    propsRoot: I_propsRoot;
    propsLibAuto01: I_propsLibAuto01;
  }

  export const LIBADMAUTO01: FC<I_LIBADMAUTO01>;
}
