import { z } from "zod";

// For creating a new user (admin endpoint or signup)
export const createUserSchema = z.object({
  email: z.string().email("Please provide a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  status: z.enum(["ACTIVE", "SUSPENDED", "DELETED"], {
    required_error: "Status is required",
    invalid_type_error: "Status must be either ACTIVE, SUSPENDED, or DELETED",
  }),
});

// For updating a user
export const updateUserSchema = z.object({
  email: z.string().email("Please provide a valid email").optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  status: z.enum(["ACTIVE", "SUSPENDED", "DELETED"]).optional(),
});

// For query params (filter users)
export const getUsersQuerySchema = z.object({
  status: z.enum(["ACTIVE", "SUSPENDED", "DELETED"]).optional(),
  limit: z.string().regex(/^\d+$/, "Limit must be a number").optional(),
  offset: z.string().regex(/^\d+$/, "Offset must be a number").optional(),
});