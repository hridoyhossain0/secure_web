import express, { type Express} from 'express';
import router from './routes/index.ts'
import { errorMiddleware } from './middlewares/error.middleware.ts';
import { ApiError } from './utils/ApiError.ts';
const app: Express = express();

app.use('/api/v1', router)

app.use((req, res, next) => {
  next(
    new ApiError({
      statusCode: 404,
      message: "Route not found",
      code: "ROUTE_NOT_FOUND",
    })
  );
});

app.use(errorMiddleware);


export default app;