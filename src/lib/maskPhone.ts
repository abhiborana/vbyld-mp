const maskPhone = (mobile: string) => {
  const digits = mobile.replace(/\D/g, "");
  if (digits.length < 4) return "XXXXXX";
  return `XXXXXX${digits.slice(-4)}`;
};

export default maskPhone;
