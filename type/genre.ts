declare interface IGenre {
  id: number;
  name: string;
  category: string;
  book_count: number;
  download_count: number;
}

declare interface IResGenre extends IResponse<IGenre[]> {}
