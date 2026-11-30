const maskPhone = (value: string | number | null | undefined) => {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return "";
  return `XXXXXX${digits.slice(-4)}`;
};

export default maskPhone;
