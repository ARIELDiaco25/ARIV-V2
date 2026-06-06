import { useContext } from "react";
import { RenuevoContext } from "../../01.dynasty/context";
import axios from "axios";

export const Api = () => {
  const { session, mode_dev, webconf } = useContext(RenuevoContext);

  const WsdlDiaconiaGDIPRUS01 = axios.create({
    baseURL: mode_dev === "devp" ? webconf.web_server[1].path : "/ProxyMF/ProxyMFRequestPost",
    maxBodyLength: Infinity,
    headers: { Authorization: "Bearer ".concat(session.KeyTokenCore) },
  });

  const DiaconiaGtwy2 = axios.create({
    baseURL: mode_dev === "devp" ? webconf.web_server[4].path : "/ProxyMF/ProxyMFRequestPost",
    maxBodyLength: Infinity,
    headers: { Authorization: "Bearer ".concat(session.KeyTokenCore) },
  });

  const localDiaconiaGDIPRUS01 = axios.create({
    baseURL: mode_dev === "devp" ? "/localhostdebug" : "/ProxyMF/ProxyMFRequestPost",
    maxBodyLength: Infinity,
    headers: { Authorization: "Bearer ".concat(session.KeyTokenCore) },
  });

  const MSDiaconiaGDIPRUS01From = axios.create({
    baseURL:
      mode_dev === "devpx"
        ? "/MSDiaconiaProxy"
        : mode_dev === "prod"
          ? "/ProxyMF/ProxyMFRequestFrom"
          : mode_dev === "devp"
            ? webconf.web_server[1].path
            : "/ProxyMF/ProxyMFRequestFrom",
    maxBodyLength: Infinity,
    headers: {
      Authorization: "Bearer " + session.KeyTokenCore,
      "Content-Type": "multipart/form-data",
    },
  });

  return {
    WsdlDiaconiaGDIPRUS01,
    localDiaconiaGDIPRUS01,
    MSDiaconiaGDIPRUS01From,
    DiaconiaGtwy2,
  };
};
