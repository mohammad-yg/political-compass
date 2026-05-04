import { ApiClient, ApiResponse } from './types';

export const createApiClient = (baseUrl: string): ApiClient => ({
  get: <TData, TError>(url: string) =>
    request<TData, TError>('GET', baseUrl, url, null),
  post: <TData, TError>(url: string, body: object | null) =>
    request<TData, TError>('POST', baseUrl, url, body),
  put: <TData, TError>(url: string, body: object | null) =>
    request<TData, TError>('PUT', baseUrl, url, body),
  delete: <TData, TError>(url: string) =>
    request<TData, TError>('DELETE', baseUrl, url, null),
});

const request = async <TData, TError>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  baseUrl: string,
  url: string,
  body: object | null,
  options?: { headers?: Record<string, string>; timeout?: number }
): Promise<ApiResponse<TData, TError>> => {
  try {
    const response = await fetch(urlCombine(baseUrl, url), {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers ?? {}),
      },
      body: ['POST', 'PUT'].includes(method) ? JSON.stringify(body) : null,
    });

    const isJson = response.headers
      .get('content-type')
      ?.includes('application/json');

    const data = isJson ? await response.json() : await response.text();

    return {
      status: response.status,
      data: data as TData,
      error: response.ok ? null : data,
    };
  } catch (err: any) {
    // Timeout / Network error / Abort / DNS / CORS / ...
    return {
      status: 0,
      data: null,
      error: {
        message: err?.message ?? 'Network error',
        type: err?.name ?? 'FetchError',
      },
    };
  }
};

const urlCombine = (baseUrl: string, url: string) => {
  if (url.startsWith('/')) return baseUrl + url;

  return baseUrl + '/' + url;
};
