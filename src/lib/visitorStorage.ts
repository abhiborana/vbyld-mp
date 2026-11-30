export const VISITOR_CAPTURED_KEY = "vbyld-visitor-captured";
export const VISITOR_DISMISSED_KEY = "vbyld-visitor-dismissed";
export const VISITOR_NAME_KEY = "vbyld-visitor-name";

export const hasVisitorCaptured = () => {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(VISITOR_CAPTURED_KEY) === "1";
};

export const getVisitorName = () => {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(VISITOR_NAME_KEY);
};

export const markVisitorCaptured = (name: string) => {
  window.localStorage.setItem(VISITOR_CAPTURED_KEY, "1");
  window.localStorage.setItem(VISITOR_NAME_KEY, name.trim());
  window.sessionStorage.removeItem(VISITOR_DISMISSED_KEY);
};

export const hasVisitorDismissedSession = () => {
  if (typeof window === "undefined") return true;
  return window.sessionStorage.getItem(VISITOR_DISMISSED_KEY) === "1";
};

export const markVisitorDismissedSession = () => {
  window.sessionStorage.setItem(VISITOR_DISMISSED_KEY, "1");
};
