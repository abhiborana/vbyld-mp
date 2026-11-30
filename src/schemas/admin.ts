import { z } from "zod";
import { REQUEST_STATUSES } from "@/types/request";

export const adminLoginSchema = z.object({
  password: z.string().min(1),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;

export const adminUpdateRequestSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(REQUEST_STATUSES),
  adminNote: z.string().trim().max(2000).optional(),
});

export type AdminUpdateRequestValues = z.infer<typeof adminUpdateRequestSchema>;

export const adminUpsertMemberSchema = z.object({
  memberId: z.string().uuid(),
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().max(20),
});

export type AdminUpsertMemberValues = z.infer<typeof adminUpsertMemberSchema>;

export const adminAddMemberSchema = z.object({
  teamId: z.string().uuid(),
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().max(20),
});

export type AdminAddMemberValues = z.infer<typeof adminAddMemberSchema>;

export const adminRemoveMemberSchema = z.object({
  memberId: z.string().uuid(),
});

export type AdminRemoveMemberValues = z.infer<typeof adminRemoveMemberSchema>;

export const adminSetTeamFinalSchema = z.object({
  teamId: z.string().uuid(),
  isFinal: z.boolean(),
});

export type AdminSetTeamFinalValues = z.infer<typeof adminSetTeamFinalSchema>;
