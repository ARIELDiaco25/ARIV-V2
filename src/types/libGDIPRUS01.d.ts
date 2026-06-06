declare module "libGDIPRUS01/lib-gdiprus01" {
  import type { FC } from "react";
  import { RenuevoInitialState } from "../01.dynasty/context/RnvContext/IRenuevoContext";

  interface PropsRoot {
    onClose: () => void;
    context: RenuevoInitialState;
    open: boolean;
  }

  export const LIBGDIPRUS01: FC<PropsRoot>;
}
