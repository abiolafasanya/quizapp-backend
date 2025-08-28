import type { Request, Response, NextFunction } from "express";
import type Joi from "joi";

export const validate =
  (schema: Joi.ObjectSchema<any>, pick: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[pick], {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      return res.status(400).json({
        status: false,
        message: "Validation error",
        errors: error.details.map((d) => ({
          message: d.message,
          path: d.path,
        })),
      });
    }
    (req as any)[pick] = value;
    next();
  };
