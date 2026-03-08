declare interface IAuthor {
  id: number;
  name: string;
  birth_year: number;
  death_year: number;
  webpage: string;
  book_count: number;
  download_count: number;
}

declare interface IAuthorId {
  id: number;
  name: string;
  birth_year: number;
  death_year: number;
  webpage: string;
  book_count: number;
  download_count: number;
  books: {
    id: number;
    title: string;
    download_count: number;
    issued: string;
    media_type: string;
  }[];
}

declare interface IResAuthor extends IResponse<IAuthor[]> {}

declare interface IResAuthorId extends IResponse<IAuthorId[]> {}
