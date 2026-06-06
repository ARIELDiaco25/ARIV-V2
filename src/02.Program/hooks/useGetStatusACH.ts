import { useQuery } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PostStatusACH } from "../interfaces/services";
import type { ResponseStatusACH } from "../interfaces/data";
import axios from "axios";

interface UseGetStatusACHReturn {
  statusACH: ResponseStatusACH;
  statusACH_error: Error | null;
  statusACH_isLoading: boolean;
  statusACH_isFetching: boolean;
  statusACH_refetch: () => void;
}

export const useGetStatusACH = (params: PostStatusACH): UseGetStatusACHReturn => {
  const { post_StatusACH } = Services();

  const query = useQuery({
    queryKey: ["get_StatusTransaction", params.traceNumber],
    queryFn: async () => {
      try {
        return await post_StatusACH(params);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          return null;
        }
        throw error;
      }
    },
    enabled: params._enabled,
    refetchInterval: 20000,
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    refetchOnReconnect: "always",
  });

  const statusACH = query.data ? (query.data ?? null) : null;

  return {
    statusACH,
    statusACH_error: query.error,
    statusACH_isFetching: query.isFetching,
    statusACH_isLoading: query.isLoading,
    statusACH_refetch: query.refetch,
  };
};
