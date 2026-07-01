import { AppError } from "./app-error";

export const err = {
  notFound(resource: string) {
    return new AppError(404, `${resource} not found`, "NOT_FOUND");
  },

  conflict(message: string) {
    return new AppError(409, message, "CONFLICT");
  },

  forbidden(message: string) {
    return new AppError(403, message, "FORBIDDEN");
  },
};
