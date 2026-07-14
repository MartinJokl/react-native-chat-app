import CustomAPIError from "./custom-api-error.ts";

export default class UnauthorizedError extends CustomAPIError {
  constructor(message: string) {
    super(message, 401);
  }
}