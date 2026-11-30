import { z } from "zod";
import { REQUEST_TYPES } from "@/types/request";

export const changeRequestSchema = z.object({
  requesterName: z.string().trim().min(1).max(120),
  districtId: z.string().trim().min(1).max(80),
  mobile: z
    .string()
    .trim()
    .min(8)
    .max(20)
    .regex(/^[\d+\-\s()]+$/, "Enter a valid mobile number"),
  requestType: z.enum(REQUEST_TYPES),
  description: z.string().trim().min(1).max(2000),
});

export type ChangeRequestValues = z.infer<typeof changeRequestSchema>;
