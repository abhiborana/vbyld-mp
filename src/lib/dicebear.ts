const DICEBEAR_BASE = "https://api.dicebear.com/11.x/pixel-art/svg";

export const dicebearUrl = (seed: string) => {
  const value = seed.trim() || "guest";
  return `${DICEBEAR_BASE}?seed=${encodeURIComponent(value)}`;
};
