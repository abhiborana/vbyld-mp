"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Download, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import {
  adminAddMember,
  adminLogout,
  adminRemoveMember,
  adminSetTeamFinal,
  adminUpdateRequest,
  adminUpsertMember,
} from "@/actions/admin";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import cn from "@/lib/cn";
import {
  buildRosterExportRows,
  downloadBlobFile,
  downloadTextFile,
  rosterRowsToCsv,
  rosterRowsToSheetMatrix,
} from "@/lib/exportRoster";
import {
  adminAddMemberSchema,
  type AdminAddMemberValues,
  adminUpdateRequestSchema,
  type AdminUpdateRequestValues,
  adminUpsertMemberSchema,
  type AdminUpsertMemberValues,
} from "@/schemas/admin";
import type { District } from "@/types/district";
import type { ChangeRequest, RequestStatus } from "@/types/request";
import { REQUEST_STATUSES } from "@/types/request";

type RequestTab = "all" | "pending" | "review" | "cancelled" | "resolved";

const REQUEST_TABS: Array<{ id: RequestTab; label: string }> = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "review", label: "Review" },
  { id: "cancelled", label: "Cancelled" },
  { id: "resolved", label: "Resolved" },
];

type AdminPanelProps = {
  initialRequests: ChangeRequest[];
  districts: District[];
};

const matchesRequestTab = (status: RequestStatus, tab: RequestTab) => {
  if (tab === "all") return true;
  return status === tab;
};

const AdminPanel = ({ initialRequests, districts }: AdminPanelProps) => {
  const router = useRouter();
  const [requests, setRequests] = useState(initialRequests);
  const [roster, setRoster] = useState(districts);
  const [message, setMessage] = useState<string | null>(null);
  const [requestTab, setRequestTab] = useState<RequestTab>("all");
  const [pending, startTransition] = useTransition();
  const [selectedDistrictId, setSelectedDistrictId] = useState(
    districts[0]?.id ?? "",
  );
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [addingTeamId, setAddingTeamId] = useState<string | null>(null);
  const [managingRequestId, setManagingRequestId] = useState<string | null>(
    null,
  );

  const filteredRequests = requests.filter((request) =>
    matchesRequestTab(request.status, requestTab),
  );

  const tabCounts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    review: requests.filter((r) => r.status === "review").length,
    cancelled: requests.filter((r) => r.status === "cancelled").length,
    resolved: requests.filter((r) => r.status === "resolved").length,
  };

  useEffect(() => {
    setRequests(initialRequests);
  }, [initialRequests]);

  useEffect(() => {
    setRoster(districts);
  }, [districts]);

  const selectedDistrict = roster.find((d) => d.id === selectedDistrictId);

  const statusForm = useForm<AdminUpdateRequestValues>({
    resolver: zodResolver(adminUpdateRequestSchema),
    defaultValues: {
      id: initialRequests[0]?.id ?? "",
      status: "review",
      adminNote: "",
    },
  });

  const upsertForm = useForm<AdminUpsertMemberValues>({
    resolver: zodResolver(adminUpsertMemberSchema),
    defaultValues: { memberId: "", name: "", phone: "" },
  });

  const addForm = useForm<AdminAddMemberValues>({
    resolver: zodResolver(adminAddMemberSchema),
    defaultValues: { teamId: "", name: "", phone: "" },
  });

  const onStatus = statusForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await adminUpdateRequest(values);
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setRequests((prev) =>
        prev.map((row) =>
          row.id === result.request.id ? result.request : row,
        ),
      );
      setMessage(
        `Updated ${result.request.id.slice(0, 8)}… → ${result.request.status}`,
      );
      setManagingRequestId(null);
      router.refresh();
    });
  });

  const refreshData = () => {
    startTransition(() => {
      router.refresh();
      setMessage("Refreshed requests and roster");
    });
  };

  const onUpsert = upsertForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await adminUpsertMember(values);
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setMessage("Member updated on live roster");
      setEditingMemberId(null);
      upsertForm.reset({ memberId: "", name: "", phone: "" });
      router.refresh();
    });
  });

  const onAdd = addForm.handleSubmit((values) => {
    startTransition(async () => {
      const result = await adminAddMember(values);
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setMessage("Member added to live roster");
      setAddingTeamId(null);
      addForm.reset({ teamId: "", name: "", phone: "" });
      router.refresh();
    });
  });

  const exportStamp = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const exportCsv = () => {
    const rows = buildRosterExportRows(roster);
    downloadTextFile(
      `vbyld-mp-teams-${exportStamp()}.csv`,
      rosterRowsToCsv(rows),
      "text/csv;charset=utf-8",
    );
    setMessage(`Exported CSV · ${rows.length} members`);
  };

  const exportXlsx = () => {
    startTransition(async () => {
      try {
        const XLSX = await import("xlsx");
        const rows = buildRosterExportRows(roster);
        const sheet = XLSX.utils.aoa_to_sheet(rosterRowsToSheetMatrix(rows));
        const book = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(book, sheet, "Teams");
        const buffer = new Uint8Array(
          XLSX.write(book, {
            bookType: "xlsx",
            type: "array",
          }) as ArrayLike<number>,
        );
        downloadBlobFile(
          `vbyld-mp-teams-${exportStamp()}.xlsx`,
          new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          }),
        );
        setMessage(`Exported XLSX · ${rows.length} members`);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "XLSX export failed",
        );
      }
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[#081854]">Admin · requests</h1>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={refreshData}
          >
            <RefreshCw
              className={cn("size-4", pending && "animate-spin")}
              aria-hidden
            />
            Refresh
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={() => {
              startTransition(async () => {
                await adminLogout();
                router.refresh();
              });
            }}
          >
            Log out
          </Button>
        </div>
      </div>

      {message ? (
        <p className="rounded-md border border-[#e0e0e0] bg-white px-3 py-2 text-sm text-[#081854]">
          {message}
        </p>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#081854]">Requests</h2>
        <div
          role="tablist"
          aria-label="Request status"
          className="flex flex-wrap gap-1 rounded-md border border-[#e0e0e0] bg-[#f8f9fa] p-1"
        >
          {REQUEST_TABS.map((tab) => {
            const selected = requestTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={cn(
                  "rounded px-3 py-2 text-sm font-semibold transition-colors",
                  selected
                    ? "bg-white text-[#081854] shadow-sm"
                    : "text-[#4a4a4a] hover:text-[#081854]",
                )}
                onClick={() => setRequestTab(tab.id)}
              >
                {tab.label}
                <span className="ml-1.5 text-xs font-medium text-[#4a4a4a]">
                  {tabCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>
        {filteredRequests.length === 0 ? (
          <p className="rounded-md border border-dashed border-[#e0e0e0] bg-white px-4 py-6 text-sm text-[#4a4a4a]">
            No requests in this tab.
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredRequests.map((request) => (
              <li
                key={request.id}
                className="rounded-md border border-[#e0e0e0] bg-white p-4"
              >
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#081854]">
                      {request.requestType} · {request.districtName}
                    </p>
                    <p className="text-sm text-[#4a4a4a]">
                      {request.requesterName} · {request.mobile}
                    </p>
                  </div>
                  <span className="text-xs font-bold tracking-wide text-[#bc4717] uppercase">
                    {request.status}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm">
                  {request.description}
                </p>
                <button
                  type="button"
                  className="mt-2 text-xs font-semibold text-[#005696] underline"
                  onClick={() => {
                    statusForm.reset({
                      id: request.id,
                      status: request.status,
                      adminNote: request.adminNote ?? "",
                    });
                    setSelectedDistrictId(request.districtId);
                    setManagingRequestId(request.id);
                  }}
                >
                  Manage this request
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {managingRequestId ? (
        <section className="rounded-md border border-[#e0e0e0] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#081854]">Set status</h2>
            <Button
              type="button"
              variant="outline"
              className="h-8 px-2 text-xs"
              onClick={() => setManagingRequestId(null)}
            >
              Close
            </Button>
          </div>
          <form className="mt-3 grid gap-3 sm:grid-cols-2" onSubmit={onStatus}>
            <label className="space-y-1 text-sm sm:col-span-2">
              <span className="font-semibold">Request id</span>
              <Input {...statusForm.register("id")} readOnly />
            </label>
            <label className="space-y-1 text-sm">
              <span className="font-semibold">Status</span>
              <select
                className="h-10 w-full rounded-md border border-[#bdbdbd] px-3"
                {...statusForm.register("status")}
              >
                {REQUEST_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-sm sm:col-span-2">
              <span className="font-semibold">Admin note</span>
              <textarea
                className="min-h-20 w-full rounded-md border border-[#bdbdbd] px-3 py-2 text-sm"
                {...statusForm.register("adminNote")}
              />
            </label>
            <Button type="submit" disabled={pending}>
              Save status
            </Button>
          </form>
        </section>
      ) : null}

      <section className="rounded-md border border-[#e0e0e0] bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#081854]">
              Apply to live roster
            </h2>
            <p className="mt-1 text-sm text-[#4a4a4a]">
              Edit / add members inline. Export is A–Z by district, Team 1 then
              Team 2.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" className="h-9" onClick={exportCsv}>
              <Download className="size-4" aria-hidden />
              Export CSV
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="h-9"
              disabled={pending}
              onClick={exportXlsx}
            >
              <Download className="size-4" aria-hidden />
              Export XLSX
            </Button>
          </div>
        </div>

        <label className="mt-4 block space-y-1 text-sm">
          <span className="font-semibold">District</span>
          <select
            className="h-10 w-full rounded-md border border-[#bdbdbd] px-3"
            value={selectedDistrictId}
            onChange={(event) => {
              setSelectedDistrictId(event.target.value);
              setEditingMemberId(null);
              setAddingTeamId(null);
            }}
          >
            {roster.map((district) => (
              <option key={district.id} value={district.id}>
                {district.name}
              </option>
            ))}
          </select>
        </label>

        {selectedDistrict ? (
          <div className="mt-4 space-y-4">
            {selectedDistrict.teams.map((team) => (
              <div key={team.id} className="rounded-md bg-[#f8f9fa] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold tracking-wide text-[#bc4717] uppercase">
                      {team.name}
                    </p>
                    {team.isFinal ? (
                      <span className="rounded bg-[#081854] px-1.5 py-0.5 text-[10px] font-semibold text-white uppercase">
                        Final
                      </span>
                    ) : null}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-8 px-2 text-xs"
                    disabled={pending}
                    onClick={() => {
                      startTransition(async () => {
                        const result = await adminSetTeamFinal({
                          teamId: team.id,
                          isFinal: !team.isFinal,
                        });
                        setMessage(
                          result.ok
                            ? team.isFinal
                              ? "Team unlocked"
                              : "Team marked final"
                            : result.error,
                        );
                        router.refresh();
                      });
                    }}
                  >
                    {team.isFinal ? "Unlock" : "Mark final"}
                  </Button>
                </div>

                <ul className="mt-2 space-y-2">
                  {team.members.map((member) => (
                    <li key={member.id} className="rounded-md bg-white p-2">
                      {editingMemberId === member.id ? (
                        <form className="grid gap-2 sm:grid-cols-3" onSubmit={onUpsert}>
                          <input type="hidden" {...upsertForm.register("memberId")} />
                          <Input
                            placeholder="Name"
                            {...upsertForm.register("name")}
                            autoFocus
                          />
                          <Input
                            placeholder="Mobile (optional)"
                            {...upsertForm.register("phone")}
                          />
                          <div className="flex gap-2">
                            <Button
                              type="submit"
                              className="h-10 px-3 text-sm"
                              disabled={pending}
                            >
                              Save
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              className="h-10 px-3 text-sm"
                              onClick={() => {
                                setEditingMemberId(null);
                                upsertForm.reset({
                                  memberId: "",
                                  name: "",
                                  phone: "",
                                });
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                          {upsertForm.formState.errors.name ? (
                            <p className="text-xs text-[#bc4717] sm:col-span-3">
                              {upsertForm.formState.errors.name.message}
                            </p>
                          ) : null}
                        </form>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <span>
                            {member.name}{" "}
                            <span className="font-mono text-[#4a4a4a]">
                              {member.phoneMasked || "—"}
                            </span>
                          </span>
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              className="h-8 px-2 text-xs"
                              disabled={team.isFinal || pending}
                              onClick={() => {
                                setAddingTeamId(null);
                                setEditingMemberId(member.id);
                                upsertForm.reset({
                                  memberId: member.id,
                                  name: member.name,
                                  phone: "",
                                });
                              }}
                            >
                              Edit
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              className="h-8 px-2 text-xs"
                              disabled={pending || team.isFinal}
                              onClick={() => {
                                startTransition(async () => {
                                  const result = await adminRemoveMember({
                                    memberId: member.id,
                                  });
                                  setMessage(
                                    result.ok
                                      ? "Member removed"
                                      : result.error,
                                  );
                                  router.refresh();
                                });
                              }}
                            >
                              Remove
                            </Button>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>

                {addingTeamId === team.id ? (
                  <form
                    className="mt-3 grid gap-2 rounded-md border border-[#e0e0e0] bg-white p-2 sm:grid-cols-3"
                    onSubmit={onAdd}
                  >
                    <input type="hidden" {...addForm.register("teamId")} />
                    <Input
                      placeholder="New member name"
                      {...addForm.register("name")}
                      autoFocus
                    />
                    <Input
                      placeholder="Mobile (optional)"
                      {...addForm.register("phone")}
                    />
                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        className="h-10 px-3 text-sm"
                        disabled={pending}
                      >
                        Add
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="h-10 px-3 text-sm"
                        onClick={() => {
                          setAddingTeamId(null);
                          addForm.reset({ teamId: "", name: "", phone: "" });
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                    {addForm.formState.errors.name ? (
                      <p className="text-xs text-[#bc4717] sm:col-span-3">
                        {addForm.formState.errors.name.message}
                      </p>
                    ) : null}
                    {addForm.formState.errors.teamId ? (
                      <p className="text-xs text-[#bc4717] sm:col-span-3">
                        {addForm.formState.errors.teamId.message}
                      </p>
                    ) : null}
                  </form>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-3 h-8 px-2 text-xs"
                    disabled={team.isFinal || pending}
                    onClick={() => {
                      setEditingMemberId(null);
                      setAddingTeamId(team.id);
                      addForm.reset({
                        teamId: team.id,
                        name: "",
                        phone: "",
                      });
                    }}
                  >
                    Add to {team.name}
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
};

export default AdminPanel;
