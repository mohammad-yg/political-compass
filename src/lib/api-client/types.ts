export interface ApiClient {
  get<TData, TError = any>(url: string): Promise<ApiResponse<TData, TError>>;
  post<TData, TError = any>(
    url: string,
    data: object
  ): Promise<ApiResponse<TData, TError>>;
  put<TData, TError = any>(
    url: string,
    data: object
  ): Promise<ApiResponse<TData, TError>>;
  delete<TData, TError = any>(url: string): Promise<ApiResponse<TData, TError>>;
}

export interface ApiResponse<TData, TError = any> {
  status: number;
  data: TData | null;
  error: TError | null | RequestError;
}

type RequestError = {
  message: string;
  type: string;
};
