import { Router } from "express";
import { userRouter } from "../modules/user/user.routes.ts";
import { errorMiddleware } from "../middlewares/error.middleware.ts";
const router = Router()

router.use('/', userRouter)
router.use(errorMiddleware);
export default router;
    
