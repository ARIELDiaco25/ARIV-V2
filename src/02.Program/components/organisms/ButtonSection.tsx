import { mdiAccount, mdiAccountClock } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Button, Tooltip } from "antd";
import type { ComponentProps } from "./CustomerModal";
import { ViewClientModal, type ViewClientModalType } from "../../@types/views.types";

interface ButtonSectionProps extends ComponentProps {
  onSelectView?: (view: ViewClientModalType) => void;
}

export const ButtonSection = ({ onSelectView }: ButtonSectionProps) => {
  return (
    <div className="button-section">
      <Tooltip color="blue" title="Se registrará un nuevo usuario financiero en UIAGE" placement="left">
        <Button
          className="h-100 button"
          onClick={() => onSelectView?.(ViewClientModal.UsuarioFinanciero)}
          children={
            <div className="content">
              <div className="icon">
                <Icon className="svg" path={mdiAccount} size={1.5} />
              </div>
              <p className="m-0">Cliente Financiero</p>
            </div>
          }
        />
      </Tooltip>
      <Tooltip color="blue" title="Se registrará un nuevo usuario inusual en PCUSU" placement="right">
        <Button
          className="h-100 button"
          onClick={() => onSelectView?.(ViewClientModal.UsuarioInusual)}
          children={
            <div className="content">
              <div className="icon">
                <Icon className="svg" path={mdiAccountClock} size={1.5} />
              </div>
              <p className="m-0">Cliente Inusual</p>
            </div>
          }
        />
      </Tooltip>
    </div>
  );
};
