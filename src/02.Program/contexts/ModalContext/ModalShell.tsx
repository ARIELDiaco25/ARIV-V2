import { RnvModals } from "../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import type { ReactNode } from "react";

export interface ModalConfig {
  open: boolean;
  title: string;
  width?: number;
  className?: string;
  rnv_typeEventModap: "rnv_reg" | "rnv_edi" | "rnv_baj" | "rnv_inf" | "rnv_dyna";
  rnv_TextBtnSucc?: string;
  rnv_TextBtnCanc?: string;
  isLoading?: boolean;
  onSucc: () => Promise<void> | void;
  onCanc: () => void;
}

interface ModalShellProps {
  config: ModalConfig;
  children: ReactNode;
}

export const ModalShell = ({ config, children }: ModalShellProps) => {
  const {
    open,
    title,
    width,
    className = "",
    rnv_typeEventModap,
    rnv_TextBtnSucc,
    rnv_TextBtnCanc,
    isLoading,
    onSucc,
    onCanc,
  } = config;

  return (
    <RnvModals
      open={open}
      title={title}
      width={width}
      className={className}
      rnv_typeEventModap={rnv_typeEventModap}
      rnv_TextBtnSucc={rnv_TextBtnSucc}
      rnv_TextBtnCanc={rnv_TextBtnCanc}
      rnv_loadindButtonAction={isLoading}
      rnv_onSucc={onSucc}
      rnv_onCanc={onCanc}
      destroyOnHidden
      centered
    >
      {children}
    </RnvModals>
  );
};
