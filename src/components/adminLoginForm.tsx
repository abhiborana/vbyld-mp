"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { adminLogin } from "@/actions/admin";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { adminLoginSchema, type AdminLoginValues } from "@/schemas/admin";

const AdminLoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AdminLoginValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const result = await adminLogin(values);
    if (!result.ok) {
      setError(result.error);
      toast.error(result.error);
      return;
    }
    toast.success("Signed in");
    router.refresh();
  });

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-24 max-w-sm space-y-4 rounded-md border border-[#e0e0e0] bg-white p-6"
    >
      <h1 className="text-xl font-bold text-[#081854]">Admin login</h1>
      <label className="block space-y-1.5 text-sm">
        <span className="font-semibold text-[#081854]">Password</span>
        <Input type="password" autoComplete="current-password" {...register("password")} />
      </label>
      {error ? <p className="text-sm text-[#bc4717]">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Checking…" : "Enter"}
      </Button>
    </form>
  );
};

export default AdminLoginForm;
