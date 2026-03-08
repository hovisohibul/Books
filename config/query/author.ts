import { useQuery } from "@tanstack/react-query";
import { ENDP } from "../endpoint";

export const useAllAuthor = (params?: IParams) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["authors", params],
    queryFn: () => ENDP.author.get(params),
    retry: 1,
  });

  return {
    authorItems: data?.results || [],
    isLoading,
    error,
  };
};

export const useDetailAuthor = (id: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["author", id],
    queryFn: () => ENDP.author.getBydId(id),
    retry: 1,
    enabled: id ? true : false,
  });

  return {
    authorItems: data?.results || [],
    isLoading,
  };
};
