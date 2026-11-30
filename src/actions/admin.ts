"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  getAdminDbSecret,
  getAdminPassword,
  isValidAdminToken,
  makeAdminToken,
} from "@/lib/adminSession";
import mapRequestRow from "@/lib/mapRequestRow";
import maskPhone from "@/lib/maskPhone";
import {
  adminAddMemberSchema,
  type AdminAddMemberValues,
  adminLoginSchema,
  type AdminLoginValues,
  adminRemoveMemberSchema,
  type AdminRemoveMemberValues,
  adminSetTeamFinalSchema,
  type AdminSetTeamFinalValues,
  adminUpdateRequestSchema,
  type AdminUpdateRequestValues,
  adminUpsertMemberSchema,
  type AdminUpsertMemberValues,
} from "@/schemas/admin";
import getSupabase from "@/services/supabase/client";
import type { ChangeRequest } from "@/types/request";

const unauthorized = { ok: false as const, error: "Unauthorized" };

const revalidatePortal = async () => {
  await Promise.resolve();
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/request");
};

const requireAdmin = async () => {
  const jar = await cookies();
  return isValidAdminToken(jar.get(ADMIN_COOKIE)?.value);
};

const requireSecret = () => {
  const secret = getAdminDbSecret();
  if (!secret) throw new Error("ADMIN_DB_SECRET is not configured");
  return secret;
};

export const isAdminAuthenticated = async () => {
  const jar = await cookies();
  return isValidAdminToken(jar.get(ADMIN_COOKIE)?.value);
};

export const adminLogin = async (input: AdminLoginValues) => {
  const values = adminLoginSchema.parse(input);
  const expected = getAdminPassword();
  if (!expected || values.password !== expected) {
    return { ok: false as const, error: "Wrong password" };
  }

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, makeAdminToken(expected), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return { ok: true as const };
};

export const adminLogout = async () => {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  return { ok: true as const };
};

export const adminListRequests = async (): Promise<
  { ok: true; requests: ChangeRequest[] } | { ok: false; error: string }
> => {
  if (!(await requireAdmin())) return unauthorized;
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc("vbyld_admin_list_requests", {
    p_secret: requireSecret(),
  });
  if (error) return { ok: false, error: error.message };
  return {
    ok: true,
    requests: (data ?? []).map((row: Parameters<typeof mapRequestRow>[0]) =>
      mapRequestRow(row),
    ),
  };
};

export const adminUpdateRequest = async (input: AdminUpdateRequestValues) => {
  if (!(await requireAdmin())) return unauthorized;
  const values = adminUpdateRequestSchema.parse(input);
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc("vbyld_admin_update_request", {
    p_secret: requireSecret(),
    p_id: values.id,
    p_status: values.status,
    p_admin_note: values.adminNote?.trim() || null,
  });
  if (error) return { ok: false as const, error: error.message };
  await revalidatePortal();
  return {
    ok: true as const,
    request: mapRequestRow(data as Parameters<typeof mapRequestRow>[0]),
  };
};

export const adminUpsertMember = async (input: AdminUpsertMemberValues) => {
  if (!(await requireAdmin())) return unauthorized;
  const values = adminUpsertMemberSchema.parse(input);
  const phoneMasked = values.phone?.trim()
    ? maskPhone(values.phone)
    : undefined;
  const supabase = getSupabase();

  if (phoneMasked === undefined) {
    const { data: existing, error: readError } = await supabase
      .from("vbyld-members")
      .select("phone_masked")
      .eq("id", values.memberId)
      .maybeSingle();
    if (readError) return { ok: false as const, error: readError.message };
    const { data, error } = await supabase.rpc("vbyld_admin_upsert_member", {
      p_secret: requireSecret(),
      p_member_id: values.memberId,
      p_name: values.name,
      p_phone_masked: existing?.phone_masked ?? "",
    });
    if (error) return { ok: false as const, error: error.message };
    await revalidatePortal();
    return { ok: true as const, member: data };
  }

  const { data, error } = await supabase.rpc("vbyld_admin_upsert_member", {
    p_secret: requireSecret(),
    p_member_id: values.memberId,
    p_name: values.name,
    p_phone_masked: phoneMasked,
  });
  if (error) return { ok: false as const, error: error.message };
  await revalidatePortal();
  return { ok: true as const, member: data };
};

export const adminAddMember = async (input: AdminAddMemberValues) => {
  if (!(await requireAdmin())) return unauthorized;
  const values = adminAddMemberSchema.parse(input);
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc("vbyld_admin_add_member", {
    p_secret: requireSecret(),
    p_team_id: values.teamId,
    p_name: values.name,
    p_phone_masked: values.phone?.trim() ? maskPhone(values.phone) : "",
  });
  if (error) return { ok: false as const, error: error.message };
  await revalidatePortal();
  return { ok: true as const, member: data };
};

export const adminRemoveMember = async (input: AdminRemoveMemberValues) => {
  if (!(await requireAdmin())) return unauthorized;
  const values = adminRemoveMemberSchema.parse(input);
  const supabase = getSupabase();
  const { error } = await supabase.rpc("vbyld_admin_remove_member", {
    p_secret: requireSecret(),
    p_member_id: values.memberId,
  });
  if (error) return { ok: false as const, error: error.message };
  await revalidatePortal();
  return { ok: true as const };
};

export const adminSetTeamFinal = async (input: AdminSetTeamFinalValues) => {
  if (!(await requireAdmin())) return unauthorized;
  const values = adminSetTeamFinalSchema.parse(input);
  const supabase = getSupabase();
  const { data, error } = await supabase.rpc("vbyld_admin_set_team_final", {
    p_secret: requireSecret(),
    p_team_id: values.teamId,
    p_is_final: values.isFinal,
  });
  if (error) return { ok: false as const, error: error.message };
  await revalidatePortal();
  return { ok: true as const, team: data };
};
