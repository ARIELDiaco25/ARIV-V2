import { useQuery } from "@tanstack/react-query";
import type { Concepts } from "../interfaces/data";
import type { PostConcepts } from "../interfaces/services";
import { Services } from "../services/Services";

interface UseGetConceptsReturn {
  concepts: Concepts[];
  concepts_error: Error | null;
  concepts_isLoading: boolean;
  concepts_isFetching: boolean;
  concepts_refetch: () => void;
}

export const useGetConcepts = (params: PostConcepts): UseGetConceptsReturn => {
  const { post_Concepts } = Services();

  const query = useQuery({
    queryKey: ["get_Concepts", params.camaraCodigo, params.etapa],
    queryFn: () => post_Concepts(params),
    enabled: params._enabled ?? true,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const concepts = query.data?.data.codigo === "00" ? (query.data.data.data ?? []) : [];

  return {
    concepts,
    concepts_error: query.error,
    concepts_isFetching: query.isFetching,
    concepts_isLoading: query.isLoading,
    concepts_refetch: query.refetch,
  };
};
