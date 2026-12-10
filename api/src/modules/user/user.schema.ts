
import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    name: z.string()
      .trim()
      .min(2)
      .max(80),

    email: z.string()
      .trim()
      .email()
      .max(254),

    password: z.string()
      .min(12)
      .max(128),
  }).strict(),
});

/** Schema for GET requests - validates query parameters */
export const getUserSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
}).strict();
