"use server";

import mapRequestRow from "@/lib/mapRequestRow";
import {
  changeRequestSchema,
  type ChangeRequestValues,
} from "@/schemas/changeRequest";
import getSupabase from "@/services/supabase/client";
import type { ChangeRequest } from "@/types/request";

export const createChangeRequest = async (input: ChangeRequestValues) => {
  const values = changeRequestSchema.parse(input);
  const supabase = getSupabase();

  const { data: district, error: districtError } = await supabase
    .from("vbyld-districts")
    .select("id, name")
    .eq("id", values.districtId)
    .maybeSingle();

  if (districtError) return { ok: false as const, error: districtError.message };
  if (!district) return { ok: false as const, error: "District not found" };

  const { data, error } = await supabase
    .from("vbyld-requests")
    .insert({
      requester_name: values.requesterName.trim(),
      district_id: district.id,
      district_name: district.name,
      mobile: values.mobile.trim(),
      request_type: values.requestType,
      description: values.description.trim(),
      status: "pending",
    })
    .select("*")
    .single();

  if (error) return { ok: false as const, error: error.message };
  return {
    ok: true as const,
    request: mapRequestRow(data as Parameters<typeof mapRequestRow>[0]),
  };
};

export const getChangeRequestsByIds = async (
  ids: string[],
): Promise<ChangeRequest[]> => {
  const clean = [...new Set(ids.filter((id) => id.length > 0))].slice(0, 50);
  if (clean.length === 0) return [];

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("vbyld-requests")
    .select("*")
    .in("id", clean)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((row) =>
    mapRequestRow(row as Parameters<typeof mapRequestRow>[0]),
  );
};
