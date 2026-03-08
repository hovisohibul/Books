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

export const useGenreById = (id: string) => {
  const { data, isLoading } = useQuery({
    queryKey: ["genre", id],
    queryFn: () => ENDP.genre.getById(id),
    retry: 1,
    enabled: id ? true : false,
  });

  return {
    genreItems: data?.results || [],
    isLoading,
  };
};
