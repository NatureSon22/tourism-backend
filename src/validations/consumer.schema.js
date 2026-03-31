import { z } from "zod";

export const getListingsSchema = z.object({
  search: z.string().trim().optional(),
  type: z.string().trim().optional(),
  subType: z.string().trim().optional(),
  amenities: z.string().trim().optional(),
  page: z
    .preprocess(
      (val) => (val ? Number(val) : 1), 
      z.number().int().positive().default(1)
    )
    .catch(1),
});

export const profilePictureSchema = z.object({
  mimetype: z.string().refine((val) => val.startsWith("image/"), {
    message: "Only image files are allowed",
  }),
  size: z.number().max(5 * 1024 * 1024, "Image must be less than 5MB"),
});