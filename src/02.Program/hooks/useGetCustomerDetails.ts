import { useQuery } from "@tanstack/react-query";
import type { CustomerData } from "../interfaces/data";
import { Services } from "../services/Services";
import type { PostCustomerDetails } from "../interfaces/services";

interface UseGetCustomerDetailsReturn {
  customerDetails: CustomerData;
  customerDetails_error: Error | null;
  customerDetails_isLoading: boolean;
  customerDetails_isFetching: boolean;
  customerDetails_refetch: () => void;
}

export const useGetCustomerDetails = (params: PostCustomerDetails): UseGetCustomerDetailsReturn => {
  const { get_CustomerDetails } = Services();

  const isEnabled = (params.codigoCliente ?? 0) !== 0 && (params.idTipoCliente ?? 0) !== 0;

  const query = useQuery({
    queryKey: ["get_CustomerDetails", params.codigoCliente, params.idTipoCliente],
    queryFn: () => get_CustomerDetails(params),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const customerDetails = query.data?.data ? (query.data.data ?? null) : null;

  return {
    customerDetails,
    customerDetails_error: query.error,
    customerDetails_isFetching: query.isFetching,
    customerDetails_isLoading: query.isLoading,
    customerDetails_refetch: query.refetch,
  };
};
