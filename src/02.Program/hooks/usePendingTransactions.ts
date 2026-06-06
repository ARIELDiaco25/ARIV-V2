import { useMutation, useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PendingTransaction, PendingTransactionDetail } from "../interfaces/data";
import type {
  PostPendingTransactionDetail,
  PostRegisterPendingTransaction,
  PostSearchPendingTransactions,
  PostUpdatePendingTransactionState,
} from "../interfaces/services";

interface UsePendingTransactionsParams extends PostSearchPendingTransactions {
  _enabled?: boolean;
}

export const usePendingTransactions = ({ estadoProceso, _enabled = true }: UsePendingTransactionsParams) => {
  const {
    post_PendingTransactionDetail,
    post_PendingTransactionRegister,
    post_PendingTransactionSearch,
    post_PendingTransactionUpdate,
  } = Services();

  const query = useQuery({
    queryKey: ["pending_transactions", estadoProceso],
    queryFn: () => post_PendingTransactionSearch({ estadoProceso }),
    enabled: _enabled,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const registerMutation = useMutation({
    mutationFn: (body: PostRegisterPendingTransaction) => post_PendingTransactionRegister(body),
  });

  const detailMutation = useMutation({
    mutationFn: (body: PostPendingTransactionDetail) => post_PendingTransactionDetail(body),
  });

  const updateMutation = useMutation({
    mutationFn: (body: PostUpdatePendingTransactionState) => post_PendingTransactionUpdate(body),
  });

  const data = query.data?.data ?? query.data;
  const pendingTransactions: PendingTransaction[] = Array.isArray(data) ? data : [];

  return {
    pendingTransactions,
    pendingTransactions_error: query.error,
    pendingTransactions_isFetching: query.isFetching,
    pendingTransactions_isLoading: query.isLoading,
    pendingTransactions_refetch: query.refetch,
    registerPendingTransaction: registerMutation.mutateAsync,
    registerPendingTransaction_isLoading: registerMutation.isPending,
    getPendingTransactionDetail: async (body: PostPendingTransactionDetail): Promise<PendingTransactionDetail> => {
      const response = await detailMutation.mutateAsync(body);
      return (response.data ?? response) as PendingTransactionDetail;
    },
    pendingTransactionDetail_isLoading: detailMutation.isPending,
    updatePendingTransaction: updateMutation.mutateAsync,
    updatePendingTransaction_isLoading: updateMutation.isPending,
  };
};
