import { Button } from "antd";
import { RnvBox } from "../../../01.dynasty/components/UI/templates";
import { mdiMagnify, mdiPlus } from "@mdi/js";
import { Icon } from "@mdi/react";
import "./AppNavBar.scss";
import { PagesView, type PagesViewType } from "../../@types/views.types";
import { useModalContext } from "../../contexts/ModalContext/useModalContext";
import { MODAL_IDS } from "../../contexts/ModalContext/modalIds";

interface AppNavBarProps {
  onChangeView: (view: PagesViewType) => void;
}

export const AppNavBar = ({ onChangeView }: AppNavBarProps) => {
  const { openModal } = useModalContext();
  return (
    <RnvBox>
      <div className="rnv_box__content">
        <div className="rnv_box__start container-button">
          <Button
            className={`rnv_nab_dfp`}
            icon={<Icon path={mdiPlus} size={1} />}
            children="Nuevo"
            onClick={() => onChangeView(PagesView.RequestForm)}
          />
          <Button
            className={`rnv_nab_dfp container-button__button--secondary`}
            icon={<Icon path={mdiMagnify} size={1} />}
            children="Buscar Transacciones"
            onClick={() => openModal(MODAL_IDS.SEARCH)}
          />
        </div>
        <div className="rnv_box__end"></div>
      </div>
    </RnvBox>
  );
};
