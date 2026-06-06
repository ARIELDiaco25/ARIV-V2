import { useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PostTransfers } from "../interfaces/services";
import type { Transfer } from "../interfaces/data";

interface UseGetTransactionsReturn {
  transactions: Transfer[];
  transactions_error: Error | null;
  transactions_isLoading: boolean;
  transactions_isFetching: boolean;
  transactions_refetch: () => void;
}

export const useGetTransactions = (params: PostTransfers): UseGetTransactionsReturn => {
  const { post_Transfers } = Services();

  const query = useQuery({
    queryKey: [
      "get_Transactions",
      params.fechaInicio,
      params.fechaFin,
      params.teconComd,
      params.teconPref,
      params.numeroTransaccion,
      params.cuentaOrigen,
      params.cuentaDestino,
    ],
    queryFn: () => post_Transfers(params),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const transactions = query.data?.data.codigo === "00" ? (query.data.data.data ?? []) : [];

  return {
    transactions,
    transactions_error: query.error,
    transactions_isFetching: query.isFetching,
    transactions_isLoading: query.isLoading,
    transactions_refetch: query.refetch,
  };
};
