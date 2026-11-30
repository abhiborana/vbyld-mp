"use server";

import mapRosterRows from "@/lib/mapRosterRows";
import getSupabase from "@/services/supabase/client";
import type { District } from "@/types/district";

export const getDistricts = async (): Promise<District[]> => {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("vbyld-districts")
    .select(
      `
      id,
      name,
      key,
      sort_order,
      teams:vbyld-teams (
        id,
        team_key,
        name,
        is_final,
        sort_order,
        members:vbyld-members (
          id,
          name,
          phone_masked,
          sort_order
        )
      )
    `,
    )
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);
  return mapRosterRows(
    (data ?? []) as unknown as Parameters<typeof mapRosterRows>[0],
  );
};
