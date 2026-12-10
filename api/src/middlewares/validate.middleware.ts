import type { Request, Response, NextFunction } from "express";
import type{ ZodTypeAny } from "zod";
import { ApiError } from "../utils/ApiError.js"; // প্রজেক্ট সেটআপ অনুযায়ী .js বা এক্সটেনশন ছাড়া দিতে পারেন

// Express-এর Request টাইপকে এক্সটেন্ড করা, যাতে req.validated এরর না দেয়
declare global {
  namespace Express {
    interface Request {
      validated?: any;
    }
  }
}

export const validate = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
        code: issue.code,
      }));

      return next(
        new ApiError({
          statusCode: 422,
          message: "Request validation failed",
          code: "VALIDATION_ERROR",
          errors,
        })
      );
    }

    req.validated = result.data;

    next();
  };
};
