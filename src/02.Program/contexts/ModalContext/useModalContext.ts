import { useContext } from "react";
import { ModalContext } from "./ModalProvider";

export function useModalContext() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModalContext debe usarse dentro de <ModalProvider>");
  return ctx;
}
