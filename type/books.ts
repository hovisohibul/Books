declare interface IBooks {
  id: number;
  title: string;
  alternative_title: string;
  authors: {
    id: number;
    name: string;
  }[];
  subjects: string[];
  bookshelves: string[];
  formats: {
    "text/plain": string;
    "text/html; charset=utf-8": string;
    "text/html": string;
    "application/epub+zip": string;
    "application/x-mobipocket-ebook": string;
    "text/plain; charset=utf-8": string;
    "text/plain; charset=us-ascii": string;
    "application/rdf+xml": string;
    "image/jpeg": string;
    "application/octet-stream": string;
    "application/zip": string;
  };
  download_count: number;
  issued: string;
  summary: string;
  reading_ease_score: string;
  cover_image: string;
  removed_from_catalog: string | null;
}

declare interface IResBooks extends IResponse<IBooks[]> {}

declare interface ITextBook {
  book_id: number;
  title: string;
  alternative_title: string;
  cleaning_mode: string;
  text: string;
}

declare interface IResTextBook extends ITextBook {}

// book collective
declare interface ICollective {
  id: number;
  name: string;
  description: string;
  book_count: number;
  download_count: number;
}

declare interface IResCollective extends IResponse<ICollective[]> {}

declare interface ICollectiveById {
  id: number;
  name: string;
  description: string;
  book_count: number;
  download_count: number;
  books: {
    id: string;
    title: string;
    download_count: string;
    issued: string;
    media_type: string;
    authors: {
      id: string;
      name: string;
    }[];
  }[];
}

declare interface IResCollectById extends IResponse<ICollectiveById[]> {}
