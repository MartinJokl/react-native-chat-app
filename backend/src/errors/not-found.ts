import CustomAPIError from "./custom-api-error.ts";

export default class NotFoundError extends CustomAPIError {
  constructor(message: string) {
    super(message, 404);
  }
}