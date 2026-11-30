"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { getChangeRequestsByIds } from "@/actions/requests";
import RequestChangeSheet from "@/components/requestChangeSheet";
import Button from "@/components/ui/button";
import { getStoredRequestIds } from "@/lib/requestStorage";
import { useLocale } from "@/providers/localeProvider";
import type { District } from "@/types/district";
import type { ChangeRequest } from "@/types/request";

type MyRequestsClientProps = {
  districts: District[];
};

const MyRequestsClient = ({ districts }: MyRequestsClientProps) => {
  const { t } = useLocale();
  const [requests, setRequests] = useState<ChangeRequest[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const ids = getStoredRequestIds();
    if (ids.length === 0) {
      setRequests([]);
      return;
    }
    startTransition(async () => {
      try {
        const rows = await getChangeRequestsByIds(ids);
        setRequests(rows);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load");
      }
    });
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#081854]">
            {t.request.pageTitle}
          </h1>
          <p className="mt-1 text-sm text-[#4a4a4a]">{t.request.pageHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <RequestChangeSheet districts={districts} />
          <Button variant="outline" asChild>
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>

      {pending ? (
        <p className="mt-8 text-sm text-[#4a4a4a]">Loading…</p>
      ) : null}
      {error ? <p className="mt-8 text-sm text-[#bc4717]">{error}</p> : null}

      {!pending && !error && requests.length === 0 ? (
        <p className="mt-8 text-sm text-[#4a4a4a]">{t.request.pageEmpty}</p>
      ) : null}

      <ul className="mt-6 space-y-3">
        {requests.map((request) => (
          <li
            key={request.id}
            className="rounded-md border border-[#e0e0e0] bg-white p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-[#081854]">
                  {t.request.types[request.requestType]}
                </p>
                <p className="text-sm text-[#4a4a4a]">
                  {request.districtName} · {request.requesterName}
                </p>
              </div>
              <span className="rounded bg-[#f8f9fa] px-2 py-1 text-xs font-semibold tracking-wide text-[#081854] uppercase">
                {t.request.statuses[request.status]}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-[#1f2937]">
              {request.description}
            </p>
            {request.adminNote ? (
              <p className="mt-2 text-sm text-[#005696]">
                Note: {request.adminNote}
              </p>
            ) : null}
            <p className="mt-2 font-mono text-[11px] text-[#4a4a4a]">
              {request.id}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MyRequestsClient;
