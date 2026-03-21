export interface QueryOptions {
  select?: string;
  sort?: Record<string, "asc" | "desc">;
  page?: number;
  limit?: number;
  populate?: string[];
  pagination?: boolean;
}

export interface PaginatedResponse<T> {
  docs: T[];
  totalDocs: number;
  offset: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}
