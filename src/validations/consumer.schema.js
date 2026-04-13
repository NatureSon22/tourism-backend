import { z } from "zod";

export const getListingsSchema = z.object({
  search: z.string().trim().optional(),
  type: z.string().trim().optional(),
  subtypes: z.string().trim().optional(),
  amenities: z.string().trim().optional(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  radius: z.coerce.number().positive().default(50),
  page: z
    .preprocess(
      (val) => (val ? Number(val) : 1),
      z.number().int().positive().default(1),
    )
    .catch(1),
  moduleId: z.string().trim().optional(),
});

export const getListingDetailsSchema = z.object({
  id: z.string().trim().min(1),
});

export const profilePictureSchema = z.object({
  mimetype: z.string().refine((val) => val.startsWith("image/"), {
    message: "Only image files are allowed",
  }),
  size: z.number().max(5 * 1024 * 1024, "Image must be less than 5MB"),
});
