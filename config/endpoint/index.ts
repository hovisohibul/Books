import { Client } from "../http/base";

export const ENDP = {
  books: {
    get: (params?: IParams) => Client.get<IResBooks>("/books", params),
    getById: (id: string, params?: IParams) =>
      Client.get<IResBooks>(`/books/${id}`, params),
    getTextById: (id: string, params?: IParams) =>
      Client.get<IResTextBook>(`/books/${id}/text`, params),
  },
  collective: {
    get: (params?: IParams) =>
      Client.get<IResCollective>("/bookshelves", params),
    getById: (id: string) => Client.get<IResCollectById>(`/bookshelves/${id}`),
  },
  author: {
    get: (params?: IParams) => Client.get<IResAuthor>("/authors", params),
    getBydId: (id: string) => Client.get<IResAuthorId>(`/authors/${id}`),
  },
  genre: {
    get: (params?: IParams) => Client.get<IResGenre>("/subjects", params),
    getById: (id: string) => Client.get<IResGenreId>(`/subjects/${id}`),
  },
};
