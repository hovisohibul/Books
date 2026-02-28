import { useQuery } from "@tanstack/react-query";
import { ENDP } from "../endpoint";

export const useAllGenre = (params?: IParams) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["genres", params],
    queryFn: () => ENDP.genre.get(params),
    retry: 1,
  });

  return {
    genreItems: data?.results || [],
    isLoading,
    error,
  };
};
