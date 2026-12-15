"use client";

import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { formatDate } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/types";

const STATUS_OPTIONS: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "archived",
];

const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "border-blue-500/40 bg-blue-500/15 text-blue-300",
  contacted: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  qualified: "border-violet-500/40 bg-violet-500/15 text-violet-300",
  converted: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  archived: "border-zinc-600/40 bg-zinc-700/20 text-zinc-400",
};

export function LeadsManager({
  leads,
  onRefresh,
  onNotify,
}: {
  leads: Lead[];
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const uniqueServices = useMemo(
    () => Array.from(new Set(leads.map((l) => l.service_requested))),
    [leads]
  );

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;
      const matchesService =
        serviceFilter === "all" || lead.service_requested === serviceFilter;
      const matchesSearch =
        !q ||
        lead.full_name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        (lead.company_name || "").toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q);
      return matchesStatus && matchesService && matchesSearch;
    });
  }, [leads, search, statusFilter, serviceFilter]);

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const err = await res.json();
        onNotify(err.error || "Failed to update lead status.", true);
        return;
      }
      onNotify("Lead status updated.");
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        onNotify(err.error || "Failed to delete lead.", true);
        return;
      }
      setConfirmDeleteId(null);
      onNotify("Lead deleted.");
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, company..."
            className="w-full rounded-xl border border-white/10 bg-[#08090D] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by lead status"
            className="rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-xs text-white focus:border-violet-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st.toUpperCase()}
              </option>
            ))}
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            aria-label="Filter by requested service"
            className="rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-xs text-white focus:border-violet-500 focus:outline-none"
          >
            <option value="all">All Services</option>
            {uniqueServices.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredLeads.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-zinc-400">
          No enquiries found matching the current filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <div
              key={lead.id}
              className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {lead.full_name}
                    </h3>
                    {lead.company_name && (
                      <span className="rounded-md border border-white/10 bg-[#08090D] px-2 py-0.5 text-xs text-zinc-300">
                        {lead.company_name}
                      </span>
                    )}
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase ${
                        STATUS_STYLES[lead.status]
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {lead.email} • {lead.phone} • Submitted{" "}
                    {formatDate(lead.created_at)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    disabled={busyId === lead.id}
                    onChange={(e) =>
                      handleStatusChange(lead.id, e.target.value as LeadStatus)
                    }
                    aria-label={`Change status for ${lead.full_name}`}
                    className="rounded-lg border border-white/15 bg-[#08090D] px-3 py-1.5 text-xs text-white focus:border-violet-500 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  {confirmDeleteId === lead.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busyId === lead.id}
                        onClick={() => handleDelete(lead.id)}
                        className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-zinc-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(lead.id)}
                      aria-label={`Delete lead ${lead.full_name}`}
                      className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-red-500/40 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 rounded-xl border border-white/[0.06] bg-[#08090D]/75 p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-zinc-500">Service Requested: </span>
                  <span className="font-medium text-violet-300">
                    {lead.service_requested}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500">Budget: </span>
                  <span className="font-medium text-blue-300">
                    {lead.budget}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">
                {lead.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
