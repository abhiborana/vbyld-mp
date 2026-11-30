"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import DicebearAvatar from "@/components/dicebearAvatar";
import Button from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Input from "@/components/ui/input";
import districtTeams from "@/data/districtTeams.json";
import {
  hasVisitorCaptured,
  hasVisitorDismissedSession,
  markVisitorCaptured,
  markVisitorDismissedSession,
} from "@/lib/visitorStorage";
import { useLocale } from "@/providers/localeProvider";
import {
  type VisitorCaptureValues,
  visitorCaptureSchema,
} from "@/schemas/visitorCapture";
import getSupabase from "@/services/supabase/client";

const DELAY_MS = 30_000;

const VisitorCaptureDialog = () => {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VisitorCaptureValues>({
    resolver: zodResolver(visitorCaptureSchema),
    defaultValues: { name: "", district: "" },
  });

  const watchedName = watch("name");

  useEffect(() => {
    if (hasVisitorCaptured() || hasVisitorDismissedSession()) return;

    timerRef.current = window.setTimeout(() => {
      if (!hasVisitorCaptured() && !hasVisitorDismissedSession()) {
        setOpen(true);
      }
    }, DELAY_MS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const dismissForSession = () => {
    markVisitorDismissedSession();
    setOpen(false);
  };

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const supabase = getSupabase();
      const district =
        values.district.trim().length > 0 ? values.district.trim() : null;

      const { error } = await supabase.from("vbyld-data").insert({
        name: values.name.trim(),
        district,
      });

      if (error) {
        setSubmitError(t.visitor.error);
        return;
      }

      markVisitorCaptured(values.name.trim());
      window.dispatchEvent(new Event("vbyld-visitor-updated"));
      setOpen(false);
    } catch {
      setSubmitError(t.visitor.error);
    }
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          markVisitorDismissedSession();
        }
        setOpen(next);
      }}
    >
      <DialogContent
        title={t.visitor.title}
        description={t.visitor.body}
        showClose
      >
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="flex items-center gap-3 rounded-md bg-[#f8f9fa] p-3">
            <DicebearAvatar
              seed={watchedName?.trim() || "guest"}
              alt={watchedName?.trim() || "guest"}
              size={48}
            />
            <p className="text-sm text-[#4a4a4a]">
              {watchedName?.trim() || t.visitor.namePlaceholder}
            </p>
          </div>

          <div>
            <label
              htmlFor="visitor-name"
              className="mb-1 block text-sm font-semibold text-[#081854]"
            >
              {t.visitor.nameLabel}
            </label>
            <Input
              id="visitor-name"
              autoComplete="name"
              placeholder={t.visitor.namePlaceholder}
              {...register("name")}
            />
            {errors.name ? (
              <p className="mt-1 text-sm text-[#7a1f12]">
                {locale === "hi" ? t.visitor.nameRequired : errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="visitor-district"
              className="mb-1 block text-sm font-semibold text-[#081854]"
            >
              {t.visitor.districtLabel}
            </label>
            <select
              id="visitor-district"
              className="h-10 w-full rounded-md border border-[#bdbdbd] bg-white px-3 text-base text-[#1f2937] outline-none focus:border-[#f15b43] focus:ring-2 focus:ring-[#f15b43]/25"
              {...register("district")}
            >
              <option value="">{t.visitor.districtNone}</option>
              {districtTeams.map((district) => (
                <option key={district.id} value={district.name}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>

          {submitError ? (
            <p className="text-sm text-[#7a1f12]">{submitError}</p>
          ) : null}

          <div className="flex flex-wrap gap-2 pt-1">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "…" : t.visitor.submit}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={dismissForSession}
            >
              {t.visitor.skip}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VisitorCaptureDialog;
