export interface ApiErrorOptions {
  statusCode?: number;
  message?: string;
  errors?: unknown[];
  code?: string;
  isOperational?: boolean;
  cause?: unknown;
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly errors: unknown[];
  public readonly isOperational: boolean;

  constructor({
    statusCode = 500,
    message = "Internal Server Error",
    errors = [],
    code = "INTERNAL_SERVER_ERROR",
    isOperational = true,
    cause,
  }: ApiErrorOptions = {}) {
    super(message, { cause });

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.isOperational = isOperational;

    Error.captureStackTrace?.(this, this.constructor);
  }
}
