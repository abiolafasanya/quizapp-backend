// src/modules/auth/validation.ts
import Joi from "joi";

// Allowed roles must match your User model enum
export const roles = ["user", "admin"] as const;
export type Role = (typeof roles)[number];

// Shape your controller expects
export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: Role; // optional on signup; default is "user"
}

// Register schema
export const registerSchema = Joi.object<RegisterInput>({
  name: Joi.string().trim().min(2).max(120).required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name is required",
    "string.min": "Name must be at least {#limit} characters",
    "string.max": "Name must be at most {#limit} characters",
    "any.required": "Name is required",
  }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.base": "Email must be a string",
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
    }),

  password: Joi.string().min(6).max(128).required().messages({
    "string.base": "Password must be a string",
    "string.min": "Password must be at least {#limit} characters",
    "string.max": "Password must be at most {#limit} characters",
    "any.required": "Password is required",
  }),

  // Optional; defaults to "user". If you want to disallow admin signup entirely, remove this field.
  role: Joi.string()
    .valid(...roles)
    .default("user"),
});

export const loginSchema = Joi.object<RegisterInput>({
  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.base": "Email must be a string",
      "string.email": "Email must be a valid email address",
      "any.required": "Email is required",
    }),

  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
});

// Small helper to use in controllers or as middleware
export function validateRegister(payload: unknown) {
  return registerSchema.validate(payload, {
    abortEarly: false, // collect all errors
    stripUnknown: true, // drop unexpected fields
  });
}
