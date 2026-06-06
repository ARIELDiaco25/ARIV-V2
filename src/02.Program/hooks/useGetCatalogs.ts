import { useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { Activity, Concepts, Validator } from "../interfaces/data";
import type { Validate } from "../@types/catalogs.types";

interface Extention {
  codigo: string;
  descripcion: string;
}

interface City {
  codigo: number;
  descripcion: string;
  abreviatura: string;
  pais: number;
  departamento: number;
  provincia: number;
}

interface Agency {
  codigo: number;
  descripcion: string;
  plaza: number;
  ciudad: number;
  zona: number;
  direccion: string;
}

interface Place {
  codigo: number;
  descripcion: string;
  pais: number | null;
  departamento: number | null;
  provincia: number | null;
  ciudad: number | null;
  direccion: "";
}

interface Validators {
  [Validate.OrigenDestino]: Validator[];
  [Validate.Documento]: Validator[];
}

export interface Catalogs {
  profesiones: Concepts[];
  estadosCiviles: Concepts[];
  nacionalidades: Concepts[];
  residencias: Concepts[];
  tipoDocumento: Concepts[];
  monedas: Concepts[];
  extensiones: Extention[];
  tiposPersona: Concepts[];
  ciudades: City[];
  actividadesEconomicas: Activity[];
  categoriasCaedec: Concepts[];
  agencias: Agency[];
  plazas: Place[];

  extensionesValidasCliente: string[];
  validadores: Validators;
}

interface UseGetCatalogsReturn {
  catalogs: Catalogs;
  catalogs_error: Error | null;
  catalogs_isLoading: boolean;
  catalogs_isFetching: boolean;
  catalogs_refetch: () => void;
}

export const useGetCatalogs = (): UseGetCatalogsReturn => {
  const { post_Catalogs } = Services();

  const query = useQuery({
    queryKey: ["get_Concepts"],
    queryFn: () => post_Catalogs(),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const catalogs: Catalogs = {
    tipoDocumento: query.data?.data?.codigo === "00" ? (query.data.data.tiposDocumento ?? []) : [],
    extensiones: query.data?.data?.codigo === "00" ? (query.data.data.extensiones ?? []) : [],
    tiposPersona: query.data?.data?.codigo === "00" ? (query.data.data.tiposPersona ?? []) : [],
    estadosCiviles: query.data?.data?.codigo === "00" ? (query.data.data.estadosCiviles ?? []) : [],
    extensionesValidasCliente:
      query.data?.data?.codigo === "00" ? (query.data.data.extensionesValidasCliente ?? []) : [],
    monedas: query.data?.data?.codigo === "00" ? (query.data.data.monedas ?? []) : [],
    nacionalidades: query.data?.data?.codigo === "00" ? (query.data.data.nacionalidades ?? []) : [],
    profesiones: query.data?.data?.codigo === "00" ? (query.data.data.profesiones ?? []) : [],
    residencias: query.data?.data?.codigo === "00" ? (query.data.data.residencias ?? []) : [],
    validadores: query.data?.data?.codigo === "00" ? (query.data.data.validadores ?? []) : [],
    actividadesEconomicas: query.data?.data?.codigo === "00" ? (query.data.data.actividadesEconomicas ?? []) : [],
    agencias: query.data?.data?.codigo === "00" ? (query.data.data.agencias ?? []) : [],
    categoriasCaedec: query.data?.data?.codigo === "00" ? (query.data.data.categoriasCaedec ?? []) : [],
    ciudades: query.data?.data?.codigo === "00" ? (query.data.data.ciudades ?? []) : [],
    plazas: query.data?.data?.codigo === "00" ? (query.data.data.plazas ?? []) : [],
  };

  return {
    catalogs,
    catalogs_error: query.error,
    catalogs_isFetching: query.isFetching,
    catalogs_isLoading: query.isLoading,
    catalogs_refetch: query.refetch,
  };
};
