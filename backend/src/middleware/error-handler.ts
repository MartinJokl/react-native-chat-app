import type { NextFunction, Request, Response } from "express-serve-static-core";
import CustomAPIError from "../errors/custom-api-error.ts";

export default function ErrorHandlerMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {

  let customError: CustomAPIError | null;

  if (err instanceof CustomAPIError) {
    customError = err
  }

  customError ??= new CustomAPIError('Something went wrong', 500)

  console.log(err.message);
  res.status(customError.statusCode).json({ message: customError.message });
}
