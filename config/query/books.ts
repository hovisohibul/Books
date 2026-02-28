import { useQuery } from "@tanstack/react-query";
import { ENDP } from "../endpoint";

export const useAllBooks = (params?: IParams) => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["books", params],
    queryFn: () => ENDP.books.get(params),
    retry: 1,
  });

  return {
    bookItems: data?.results || [],
    isLoading,
    refetch,
    error,
  };
};

export const useBooksById = (id: string, params?: IParams) => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["book", id, params],
    queryFn: () => ENDP.books.getById(id, params),
    retry: 1,
    enabled: id ? true : false,
  });

  return {
    booksItems: data?.results || [],
    isLoading,
    refetch,
    error,
  };
};

export const useBookByText = (id: string, params?: IParams) => {
  const { data, isLoading, refetch, error } = useQuery({
    queryKey: ["book-text", id, params],
    queryFn: () => ENDP.books.getTextById(id, params),
    retry: 1,
    enabled: id ? true : false,
  });

  return {
    textBook: data as ITextBook,
    isLoading,
    refetch,
    error,
  };
};
