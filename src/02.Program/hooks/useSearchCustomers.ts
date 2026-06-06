import { useQuery } from "@tanstack/react-query";
import type { Customer } from "../interfaces/data";
import { Services } from "../services/Services";
import type { PostSearchCustomers } from "../interfaces/services";

interface UseSearchCustomersReturn {
  customers: Customer[];
  customers_error: Error | null;
  customers_isLoading: boolean;
  customers_isFetching: boolean;
  customers_refetch: () => void;
}

export const useSearchCustomers = (params: PostSearchCustomers): UseSearchCustomersReturn => {
  const { post_SearchCustomers } = Services();

  const query = useQuery({
    queryKey: ["get_SearchCustomers", params.ci, params.extension, params.tipoDocumento],
    queryFn: () => post_SearchCustomers(params),
    enabled: !!params.tipoDocumento && !!(params.ci || params.extension),
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const customers = query.data?.data ? (query.data.data.lista ?? []) : [];

  return {
    customers,
    customers_error: query.error,
    customers_isFetching: query.isFetching,
    customers_isLoading: query.isLoading,
    customers_refetch: query.refetch,
  };
};
