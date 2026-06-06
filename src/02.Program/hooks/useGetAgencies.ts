import { useContext, useEffect } from "react";
import { RenuevoContext } from "../../01.dynasty/context";
import { Services } from "../services/Services";
import { useQuery } from "@tanstack/react-query";
import { ResponseServerDataError } from "../../01.dynasty/helpers";
import type { Agency } from "../interfaces/data";

interface UseGetAgenciesReturn {
  agencies: Agency[];
  agencies_isLoading: boolean;
  agencies_isFetching: boolean;
  agencies_refetch: () => void;
}

export const useGetAgencies = (): UseGetAgenciesReturn => {
  const { notf_cx } = useContext(RenuevoContext);
  const { get_Agencies } = Services();

  const query = useQuery({
    queryKey: ["get_Agencies"],
    queryFn: () => get_Agencies(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  useEffect(() => {
    if (query.isError) {
      const customError = Object.assign(query.error, {
        message: "ERROR EN LOS SERVICIOS, CONTACTAR CON SOPORTE TECNICO",
      });
      ResponseServerDataError(customError, notf_cx);
    }
  }, [query.isError, query.error]);

  const agencies = query.data?.data.estado === 0 ? (query.data.data.listaAgencia ?? []) : [];

  return {
    agencies,
    agencies_isLoading: query.isLoading,
    agencies_isFetching: query.isFetching,
    agencies_refetch: query.refetch,
  };
};
