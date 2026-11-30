import { z } from "zod";

export const visitorCaptureSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(120, "Name is too long"),
  district: z.string().trim().max(120, "District is too long"),
});

export type VisitorCaptureValues = z.infer<typeof visitorCaptureSchema>;
