export type Result<TData = undefined> =
  | { success: true; data: TData }
  | { success: false; error: ResultError };

export type ResultError = { key: string; message?: string };

export function success(): Result<undefined>;
export function success<T>(data: T): Result<T>;
export function success<T>(data?: T): Result<T> {
  if (data === undefined) {
    return { success: true } as Result<T>;
  }
  return { success: true, data } as Result<T>;
}

export function failed(): Result<undefined>;
export function failed<T>(error: ResultError): Result<T>;
export function failed<T>(error?: ResultError): Result<T> {
  return { success: false, error: error! } as Result<T>;
}
