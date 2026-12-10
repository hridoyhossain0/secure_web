import { Router } from "express";
import userController from "./user.controller.ts";
import { validate } from "../../middlewares/validate.middleware.ts";
import { createUserSchema, getUserSchema } from "./user.schema.ts";

export  const userRouter = Router();

userRouter.get('/', validate(getUserSchema), userController.UserController)

