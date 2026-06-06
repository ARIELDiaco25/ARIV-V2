import { useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PostStatusTransaction } from "../interfaces/services";
import type { StatusTransactionAuth } from "../interfaces/data";
import axios from "axios";

interface UseGetStatusTransactionReturn {
  statusTransactionAuth: StatusTransactionAuth;
  statusTransactionAuth_error: Error | null;
  statusTransactionAuth_isLoading: boolean;
  statusTransactionAuth_isFetching: boolean;
  statusTransactionAuth_refetch: () => void;
}

export const useGetStatusTransaction = (params: PostStatusTransaction): UseGetStatusTransactionReturn => {
  const { get_StatusTransaction } = Services();

  const query = useQuery({
    queryKey: ["get_StatusTransaction", params.numeTran],
    queryFn: async () => {
      try {
        return await get_StatusTransaction(params);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          const body = error.response.data;
          if (body?.code === "NOT_FOUND") {
            console.log("Transacción aún no existe, seguimos polling...");
            return null;
          }
        }
        throw error;
      }
    },
    enabled: params._enabled,
    refetchInterval: (data) => {
      if (data?.state?.data?.data.estado === 1) return false;
      return 20000;
    },
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const statusTransactionAuth = query.data?.data ? (query.data.data ?? null) : null;

  return {
    statusTransactionAuth,
    statusTransactionAuth_error: query.error,
    statusTransactionAuth_isFetching: query.isFetching,
    statusTransactionAuth_isLoading: query.isLoading,
    statusTransactionAuth_refetch: query.refetch,
  };
};
