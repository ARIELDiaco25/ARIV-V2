import { useQuery } from "@tanstack/react-query";
import type { SavingAccounts } from "../interfaces/data";
import type { PostSavingAccounts } from "../interfaces/services";
import { Services } from "../services/Services";

interface UseSearchSavingAccountsReturn {
  savingAccounts: SavingAccounts[];
  savingAccounts_error: Error | null;
  savingAccounts_isLoading: boolean;
  savingAccounts_isFetching: boolean;
  savingAccounts_refetch: () => void;
}

export const useSearchSavingAccounts = (params: PostSavingAccounts): UseSearchSavingAccountsReturn => {
  const { post_SavingAccounts } = Services();

  const query = useQuery({
    queryKey: ["get_SavingAccounts", params.nombreCliente, params.numeroCuenta, params.numeroDocumento],
    queryFn: () => post_SavingAccounts(params),
    enabled: !!(params.nombreCliente ?? params.numeroCuenta ?? params.numeroDocumento),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const savingAccounts = query.data?.data ? (query.data.data.data ?? []) : [];

  return {
    savingAccounts,
    savingAccounts_error: query.error,
    savingAccounts_isFetching: query.isFetching,
    savingAccounts_isLoading: query.isLoading,
    savingAccounts_refetch: query.refetch,
  };
};
