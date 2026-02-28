import { useQuery } from "@tanstack/react-query";
import { ENDP } from "../endpoint";

export const useAllCollective = (params?: IParams) => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["collectives", params],
    queryFn: () => ENDP.collective.get(params),
    retry: 1,
  });

  return {
    collectItems: data?.results || [],
    isLoading,
    refetch,
    error,
  };
};

export const useCollectById = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["collective", id],
    queryFn: () => ENDP.collective.getById(id),
    retry: 1,
    enabled: id ? true : false,
  });

  return {
    collectItems: data?.results || [],
    isLoading,
    error,
  };
};
