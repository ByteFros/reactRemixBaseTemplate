import { AxiosError } from "axios";

export interface ApiError {
  message: string;
  statusCode?: number;
  code?: string;
  errors?: Record<string, string[]>;
}

export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
    public errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export const handleHttpError = (error: unknown): HttpError => {
  if (error instanceof AxiosError) {
    const statusCode = error.response?.status || 500;
    const message = error.response?.data?.message || error.message || "An error occurred";
    const code = error.response?.data?.code;
    const errors = error.response?.data?.errors;

    return new HttpError(statusCode, message, code, errors);
  }

  if (error instanceof Error) {
    return new HttpError(500, error.message);
  }

  return new HttpError(500, "An unknown error occurred");
};

export const getErrorMessage = (error: unknown): string => {
  const httpError = handleHttpError(error);
  return httpError.message;
};
