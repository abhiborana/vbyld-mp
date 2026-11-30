"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PenLine } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { createChangeRequest } from "@/actions/requests";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  addStoredRequestId,
  getStoredRequesterName,
  setStoredRequesterName,
} from "@/lib/requestStorage";
import { useLocale } from "@/providers/localeProvider";
import {
  changeRequestSchema,
  type ChangeRequestValues,
} from "@/schemas/changeRequest";
import type { District } from "@/types/district";
import { REQUEST_TYPES } from "@/types/request";

type RequestChangeSheetProps = {
  districts: District[];
  className?: string;
  defaultDistrictId?: string;
};

const RequestChangeSheet = ({
  districts,
  className,
  defaultDistrictId,
}: RequestChangeSheetProps) => {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangeRequestValues>({
    resolver: zodResolver(changeRequestSchema),
    defaultValues: {
      requesterName: "",
      districtId: defaultDistrictId ?? districts[0]?.id ?? "",
      mobile: "",
      requestType: "team-update",
      description: "",
    },
  });

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setSubmitError(null);
      setCreatedId(null);
      reset({
        requesterName: getStoredRequesterName(),
        districtId: defaultDistrictId ?? districts[0]?.id ?? "",
        mobile: "",
        requestType: "team-update",
        description: "",
      });
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    const result = await createChangeRequest(values);
    if (!result.ok) {
      setSubmitError(result.error);
      toast.error(result.error);
      return;
    }
    addStoredRequestId(result.request.id);
    setStoredRequesterName(values.requesterName);
    setCreatedId(result.request.id);
    toast.success(t.request.success);
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button type="button" variant="outline" className={className}>
          <PenLine className="size-4 shrink-0" aria-hidden />
          {t.request.cta}
        </Button>
      </SheetTrigger>
      <SheetContent title={t.request.title}>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
          {createdId ? (
            <div className="space-y-4">
              <p className="text-sm text-[#081854]">{t.request.success}</p>
              <p className="font-mono text-xs break-all text-[#4a4a4a]">
                {createdId}
              </p>
              <Button asChild>
                <Link href="/request">{t.request.viewMine}</Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setCreatedId(null);
                  reset({
                    requesterName: getStoredRequesterName(),
                    districtId: defaultDistrictId ?? districts[0]?.id ?? "",
                    mobile: "",
                    requestType: "team-update",
                    description: "",
                  });
                }}
              >
                {t.request.another}
              </Button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={onSubmit}>
              <p className="text-sm text-[#4a4a4a]">{t.request.body}</p>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-[#081854]">
                  {t.request.name}
                </span>
                <Input {...register("requesterName")} autoComplete="name" />
                {errors.requesterName ? (
                  <span className="text-xs text-[#bc4717]">
                    {errors.requesterName.message}
                  </span>
                ) : null}
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-[#081854]">
                  {t.request.district}
                </span>
                <select
                  className="h-10 w-full rounded-md border border-[#bdbdbd] bg-white px-3 text-sm text-[#1f2937] outline-none focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25"
                  {...register("districtId")}
                >
                  {districts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </select>
                {errors.districtId ? (
                  <span className="text-xs text-[#bc4717]">
                    {errors.districtId.message}
                  </span>
                ) : null}
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-[#081854]">
                  {t.request.mobile}
                </span>
                <Input
                  {...register("mobile")}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="9876543210"
                />
                {errors.mobile ? (
                  <span className="text-xs text-[#bc4717]">
                    {errors.mobile.message}
                  </span>
                ) : null}
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-[#081854]">
                  {t.request.type}
                </span>
                <select
                  className="h-10 w-full rounded-md border border-[#bdbdbd] bg-white px-3 text-sm text-[#1f2937] outline-none focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25"
                  {...register("requestType")}
                >
                  {REQUEST_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {t.request.types[type]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-sm font-semibold text-[#081854]">
                  {t.request.description}
                </span>
                <textarea
                  className="min-h-28 w-full rounded-md border border-[#bdbdbd] bg-white px-3 py-2 text-sm text-[#1f2937] outline-none focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25"
                  {...register("description")}
                  placeholder={t.request.descriptionPlaceholder}
                />
                {errors.description ? (
                  <span className="text-xs text-[#bc4717]">
                    {errors.description.message}
                  </span>
                ) : null}
              </label>

              {submitError ? (
                <p className="text-sm text-[#bc4717]">{submitError}</p>
              ) : null}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? t.request.submitting : t.request.submit}
              </Button>
            </form>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default RequestChangeSheet;
