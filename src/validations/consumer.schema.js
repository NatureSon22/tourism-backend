import { z } from "zod";

export const getListingsSchema = z.object({
  search: z.string().trim().optional(),
  propertyType: z.string().trim().optional(),
  accommodationType: z.string().trim().optional(),
  amenities: z.string().trim().optional(),
});