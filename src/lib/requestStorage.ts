export const REQUEST_IDS_KEY = "vbyld-request-ids";
export const REQUESTER_NAME_KEY = "vbyld-requester-name";

export const getStoredRequestIds = (): string[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REQUEST_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
};

export const addStoredRequestId = (id: string) => {
  if (typeof window === "undefined") return;
  const next = [id, ...getStoredRequestIds().filter((x) => x !== id)];
  window.localStorage.setItem(REQUEST_IDS_KEY, JSON.stringify(next));
};

export const getStoredRequesterName = () => {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(REQUESTER_NAME_KEY) ?? "";
};

export const setStoredRequesterName = (name: string) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REQUESTER_NAME_KEY, name.trim());
};
