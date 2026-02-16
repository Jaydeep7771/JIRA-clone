import { AppError } from "../utils/AppError.js";

export const validate = (schema, location = "body") => (req, res, next) => {
  const result = schema.safeParse(req[location]);
  if (!result.success) {
    throw new AppError("Validation failed", 400, result.error.flatten());
  }
  req[location] = result.data;
  next();
};
