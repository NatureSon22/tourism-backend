import { z } from "zod";

export const registerSchema = z.object({
  email: z.email("Please provide a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  firstName: z.string().min(1, "First name is required"), 
  lastName: z.string().min(1, "Last name is required"),
  userName: z.string().min(3, "userName must be atleast 3 characters").max(64),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

export const forgetPasswordSchema = z.object({
  email: z.email("Please provide a valid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  newPassword: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password is too long"),
});

export const refreshSchema = z.object({
  refreshToken: z
    .string({required_error: "Refresh token is required", invalid_type_error: "Refresh token must be a string",})
    .min(1, "Refresh token cannot be empty"),
});