import { createRoot } from "react-dom/client";
import { RnvErrorPage } from "./01.dynasty/components/UI/molecules";
import "./01.dynasty/sass/dynasty.scss";
import "animate.css";
import "./01.dynasty/css/web.config.react.mf.css";
import dayjs from "dayjs";
import "dayjs/locale/es";
import weekday from "dayjs/plugin/weekday";
import localeData from "dayjs/plugin/localeData";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import { RnvIniProvider } from "./01.dynasty/context/RnvInicializa/RnvIniProvider";
import { DataRenuevo as DevData } from "./01.dynasty/constants/RnvSerialSession";
import { Program } from "./02.Program/Program";

dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.extend(isSameOrBefore);
dayjs.locale("es");

const el = document.getElementById(import.meta.env.VITE_APP)!;

const loadCss = (href?: string) =>
  href &&
  document.head.appendChild(
    Object.assign(document.createElement("link"), {
      rel: "stylesheet",
      type: "text/css",
      href,
    }),
  );

const render = (data: any) =>
  createRoot(el).render(
    data ? (
      <RnvIniProvider>
        <Program renuevo={data} />
      </RnvIniProvider>
    ) : (
      <RnvErrorPage />
    ),
  );

import.meta.env.DEV ? render(DevData) : (loadCss(el.dataset.configcss), render(el.dataset.renuevo));
