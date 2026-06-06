import { useCallback, useEffect, useRef } from "react";

interface ControlSessionProps {
  time: number;
  onLogout: () => void;
}

export const useControlSession = ({ time, onLogout }: ControlSessionProps) => {
  const timeoutIdRef = useRef<any | null>(null);

  const cerrarSesion = useCallback(() => {
    onLogout();
  }, [onLogout]);

  const resetTimer = useCallback(() => {
    if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
    timeoutIdRef.current = setTimeout(cerrarSesion, time);
  }, [cerrarSesion, time]);
  2;

  useEffect(() => {
    resetTimer();

    const events = ["mousemove", "keydown", "click"];
    events.forEach((event: any) => window.addEventListener(event, resetTimer));

    return () => {
      if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
      events.forEach((event: any) => window.removeEventListener(event, resetTimer));
    };
  }, [resetTimer]);

  return null;
};
