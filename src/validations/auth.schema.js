import { z } from "zod";

export const registerSchema = z.object({
  email: z.email("Please provide a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

export const forgetPasswordSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
});