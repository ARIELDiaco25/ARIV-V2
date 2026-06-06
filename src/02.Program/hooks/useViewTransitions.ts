import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "enter" | "entering" | "exit";
type Direction = "forward" | "back";

interface UseViewTransitionOptions<T> {
  initial: T;
  durationMs?: number;
  onChange?: (view: T) => void;
}

export function useViewTransition<T>({ initial, durationMs = 220, onChange }: UseViewTransitionOptions<T>) {
  const [current, setCurrent] = useState<T>(initial);
  const [pending, setPending] = useState<T | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [direction, setDirection] = useState<Direction>("forward");
  const [height, setHeight] = useState<number | "auto">("auto");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const exitTimeout = useRef<ReturnType<typeof setTimeout> | null>(null); // ✅ separados
  const enterTimeout = useRef<ReturnType<typeof setTimeout> | null>(null); // ✅ separados

  const clearAllTimeouts = () => {
    if (exitTimeout.current) clearTimeout(exitTimeout.current);
    if (enterTimeout.current) clearTimeout(enterTimeout.current);
  };

  const changeView = (next: T, dir: Direction = "forward") => {
    if (next === current) return;
    clearAllTimeouts(); // ✅ cancela cualquier transición en curso antes de iniciar

    if (wrapperRef.current) {
      setHeight(wrapperRef.current.offsetHeight);
    }

    setDirection(dir);
    setPending(next);
    setPhase("exit");
  };

  useEffect(() => {
    if (phase !== "exit" || pending === null) return;

    exitTimeout.current = setTimeout(() => {
      setCurrent(pending);
      onChange?.(pending);
      setPending(null);
      setPhase("enter"); // posiciona sin transición (ver getContentStyle)

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // doble rAF — espera el paint real
          if (contentRef.current) {
            setHeight(contentRef.current.offsetHeight);
          }
          setPhase("entering"); // ahora sí anima

          enterTimeout.current = setTimeout(() => {
            setPhase("idle");
            setHeight("auto");
          }, durationMs);
        });
      });
    }, durationMs);

    return () => clearAllTimeouts(); // ✅ limpia ambos al desmontar o re-ejecutar
  }, [phase, pending, durationMs, onChange]);

  const slideExit = direction === "forward" ? "-16px" : "16px";
  const slideEnter = direction === "forward" ? "16px" : "-16px";

  const getContentStyle = (): React.CSSProperties => {
    // Posiciona sin transición — el browser pinta esto antes de "entering"
    if (phase === "enter")
      return {
        transition: "none",
        opacity: 0,
        transform: `translateX(${slideEnter})`,
      };

    // Ahora sí anima desde la posición correcta
    if (phase === "entering")
      return {
        transition: `opacity ${durationMs}ms ease, transform ${durationMs}ms ease`,
        opacity: 1,
        transform: "translateX(0)",
      };

    if (phase === "exit")
      return {
        transition: `opacity ${durationMs}ms ease, transform ${durationMs}ms ease`,
        opacity: 0,
        transform: `translateX(${slideExit})`,
      };

    return {
      // idle
      transition: "none",
      opacity: 1,
      transform: "translateX(0)",
    };
  };

  const getWrapperStyle = (): React.CSSProperties => ({
    overflow: "hidden",
    transition: `height ${durationMs}ms ease`,
    height,
  });

  return {
    current,
    changeView,
    phase,
    wrapperRef,
    contentRef,
    getContentStyle,
    getWrapperStyle,
  };
}
