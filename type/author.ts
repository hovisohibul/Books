declare interface IAuthor {
  id: number;
  name: string;
  birth_year: number;
  death_year: number;
  webpage: string;
  book_count: number;
  download_count: number;
}

declare interface IResAuthor extends IResponse<IAuthor[]> {}
