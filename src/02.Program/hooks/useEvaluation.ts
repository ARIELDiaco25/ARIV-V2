import { useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PostEvaluation } from "../interfaces/services";
import type { Evaluation } from "../interfaces/data";

interface UseEvaluationReturn {
  evaluation: Evaluation;
  evaluation_error: Error | null;
  evaluation_isLoading: boolean;
  evaluation_isFetching: boolean;
  evaluation_refetch: () => void;
}

export const useEvaluation = (params: PostEvaluation): UseEvaluationReturn => {
  const { post_Evaluation } = Services();

  const query = useQuery({
    queryKey: ["get_Evaluation", params.codigoCliente, params.idTipoCliente, params.importe, params.moneda],
    queryFn: () => post_Evaluation(params),
    enabled: params._enabled,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: false,
  });

  const evaluation = query.data?.data ? (query.data.data ?? null) : null;

  return {
    evaluation,
    evaluation_error: query.error,
    evaluation_isFetching: query.isFetching,
    evaluation_isLoading: query.isLoading,
    evaluation_refetch: query.refetch,
  };
};
