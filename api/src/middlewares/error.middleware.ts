import type { Request, Response, NextFunction, ErrorRequestHandler } from "express";
import { ApiError } from "../utils/ApiError.js";

export const errorMiddleware: ErrorRequestHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Response already started or sent.
  if (res.headersSent) {
    return next(err);
  }

  const isApiError = err instanceof ApiError;

  const statusCode = isApiError ? err.statusCode : 500;

  const message = isApiError ? err.message : "Internal Server Error";

  const code = isApiError ? err.code : "INTERNAL_SERVER_ERROR";

  const errors = isApiError ? err.errors : [];

  // প্রোডাকশনে লগার (যেমন Pino বা Winston) দিয়ে এররটি লগ করুন
  // console.error(err);

  return res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
      errors,
    },
  });
};
