import type { ReactNode } from "react";
import type { ITypesModalsFooter } from "../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/IRnvModals";

export interface ModalConfig {
  title: string;
  width?: number;
  className?: string;
  rnv_typeEventModap: ITypesModalsFooter;
  rnv_TextBtnSucc?: string;
  rnv_TextBtnCanc?: string;
  isLoading?: boolean;
  onSucc: () => Promise<void> | void;
  onCanc: () => void;
}

export interface ModalShellProps {
  config: ModalConfig;
  children: ReactNode;
}
