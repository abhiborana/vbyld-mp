import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "vbyld-admin";

export const getAdminPassword = () => process.env.ADMIN_PASSWORD ?? "";

export const getAdminDbSecret = () => process.env.ADMIN_DB_SECRET ?? "";

export const makeAdminToken = (password: string) =>
  createHmac("sha256", password).update("vbyld-admin-session").digest("hex");

export const isValidAdminToken = (token: string | undefined) => {
  const password = getAdminPassword();
  if (!password || !token) return false;
  const expected = makeAdminToken(password);
  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
};
