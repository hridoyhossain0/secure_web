import type { Request, Response, NextFunction, RequestHandler } from "express";

type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<unknown>;

export const asyncHandler = (handler: AsyncRequestHandler): RequestHandler => {
  return function wrappedHandler(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
};
