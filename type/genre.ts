declare interface IGenre {
  id: number;
  name: string;
  category: string;
  book_count: number;
  download_count: number;
}

declare interface IGenreId {
  id: number;
  name: string;
  category: string;
  book_count: number;
  download_count: number;
  books: {
    id: number;
    title: string;
    download_count: number;
    issued: string;
    media_type: string;
    authors: {
      id: number;
      name: string;
    }[];
  }[];
}

declare interface IResGenre extends IResponse<IGenre[]> {}

declare interface IResGenreId extends IResponse<IGenreId[]> {}
