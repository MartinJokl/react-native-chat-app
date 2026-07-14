import CustomAPIError from "./custom-api-error.ts";

export default class BadRequestError extends CustomAPIError {
  constructor(message: string) {
    super(message, 400);
  }
}