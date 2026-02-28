declare interface IOverlay {
  id?: string;
  data?: Record<string, unknown>;
  open?: boolean;
  children?: React.ReactNode;
}

declare interface IResponse<T> {
  results: T;
  next: string;
  prev: string;
}

declare interface IPagination {
  page?: number;
  limit?: number;
  total_item?: number;
  total_page?: number;
}

declare interface IParams {
  page?: number;
  page_size?: number;
  ids?: string;
  title?: string;
  author?: string;
  cleaning_mode?: string;
  q?: string;
  search?: string;
}
