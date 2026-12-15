"use client";

import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  RefreshCw,
  Settings,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MairaaLogo } from "@/components/layout/MairaaLogo";
import { DEFAULT_SITE_SETTINGS } from "@/lib/data/default-content";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { cn, formatDate } from "@/lib/utils";
import type {
  ActivityLog,
  Lead,
  Profile,
  Project,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from "@/types";
import { LeadsManager } from "./LeadsManager";
import { ProjectsManager } from "./ProjectsManager";
import { ServicesManager } from "./ServicesManager";
import {
  MediaManager,
  type MediaFileItem,
  TestimonialsManager,
} from "./TestimonialsMediaManager";

type AdminTab =
  | "overview"
  | "leads"
  | "projects"
  | "services"
  | "testimonials"
  | "media"
  | "analytics"
  | "settings"
  | "profile";

interface OverviewStats {
  totalEnquiries: number;
  newEnquiries: number;
  contactedEnquiries: number;
  qualifiedEnquiries: number;
  convertedLeads: number;
  totalProjects: number;
  publishedProjects: number;
  activeServices: number;
  totalServices: number;
  publishedTestimonials: number;
}

const NAV_ITEMS: Array<{
  id: AdminTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "leads", label: "Leads Management", icon: Users },
  { id: "projects", label: "Project Management", icon: FolderKanban },
  { id: "services", label: "Services Management", icon: Briefcase },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "media", label: "Media Management", icon: ImageIcon },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Website Settings", icon: Settings },
  { id: "profile", label: "Admin Profile", icon: UserCheck },
];

export function AdminDashboardClient({
  initialProfile,
}: {
  initialProfile: Profile;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(
    null
  );

  // Dashboard state
  const [stats, setStats] = useState<OverviewStats>({
    totalEnquiries: 0,
    newEnquiries: 0,
    contactedEnquiries: 0,
    qualifiedEnquiries: 0,
    convertedLeads: 0,
    totalProjects: 0,
    publishedProjects: 0,
    activeServices: 0,
    totalServices: 0,
    publishedTestimonials: 0,
  });
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [mediaFiles, setMediaFiles] = useState<MediaFileItem[]>([]);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [keywordsText, setKeywordsText] = useState(
    DEFAULT_SITE_SETTINGS.seo_keywords.join(", ")
  );

  // Profile & password state
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [fullNameInput, setFullNameInput] = useState(
    initialProfile.full_name || ""
  );
  const [newPassword, setNewPassword] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const notify = useCallback((msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 4500);
  }, []);

  const loadDashboardData = useCallback(async () => {
    try {
      const [ovRes, leadsRes, projRes, svcRes, testRes, mediaRes, setRes] =
        await Promise.all([
          fetch("/api/admin/overview"),
          fetch("/api/admin/leads"),
          fetch("/api/admin/projects"),
          fetch("/api/admin/services"),
          fetch("/api/admin/testimonials"),
          fetch("/api/admin/media"),
          fetch("/api/admin/settings"),
        ]);

      if (ovRes.ok) {
        const d = await ovRes.json();
        if (d.stats) setStats(d.stats);
        if (d.activityLogs) setActivityLogs(d.activityLogs);
      }
      if (leadsRes.ok) {
        const d = await leadsRes.json();
        setLeads(d.leads || []);
      }
      if (projRes.ok) {
        const d = await projRes.json();
        setProjects(d.projects || []);
      }
      if (svcRes.ok) {
        const d = await svcRes.json();
        setServices(d.services || []);
      }
      if (testRes.ok) {
        const d = await testRes.json();
        setTestimonials(d.testimonials || []);
      }
      if (mediaRes.ok) {
        const d = await mediaRes.json();
        setMediaFiles(d.files || []);
      }
      if (setRes.ok) {
        const d = await setRes.json();
        if (d.settings) {
          const merged = {
            ...DEFAULT_SITE_SETTINGS,
            ...d.settings,
            social_links: {
              ...DEFAULT_SITE_SETTINGS.social_links,
              ...(d.settings.social_links || {}),
            },
          };
          setSettingsForm(merged);
          setKeywordsText((merged.seo_keywords || []).join(", "));
        }
      }
    } catch {
      notify("Error refreshing dashboard data.", true);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    await loadDashboardData();
  }, [loadDashboardData]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (active) {
        void loadDashboardData();
      }
    }, 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [loadDashboardData]);

  const handleLogout = async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: settingsForm.company_name,
          tagline: settingsForm.tagline,
          company_email: settingsForm.company_email,
          whatsapp_number: settingsForm.whatsapp_number.replace(/\D/g, ""),
          phone_number: settingsForm.phone_number,
          company_address: settingsForm.company_address,
          social_links: settingsForm.social_links,
          seo_title: settingsForm.seo_title,
          seo_description: settingsForm.seo_description,
          seo_keywords: keywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Could not update settings.", true);
        return;
      }
      notify("Website settings updated.");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullNameInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to update profile.", true);
        return;
      }
      setProfile(data.profile);

      if (newPassword.trim().length >= 8) {
        const supabase = createBrowserSupabaseClient();
        if (supabase) {
          const { error } = await supabase.auth.updateUser({
            password: newPassword.trim(),
          });
          if (error) {
            notify(`Name saved, but password update failed: ${error.message}`, true);
            return;
          }
          setNewPassword("");
        }
      }

      notify("Admin profile updated.");
    } finally {
      setSavingProfile(false);
    }
  };

  const serviceBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    leads.forEach((l) => {
      counts.set(
        l.service_requested,
        (counts.get(l.service_requested) || 0) + 1
      );
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [leads]);

  const conversionRate = useMemo(() => {
    if (stats.totalEnquiries === 0) return "0%";
    return `${Math.round((stats.convertedLeads / stats.totalEnquiries) * 100)}%`;
  }, [stats]);

  const kpiCards = [
    { label: "Total Enquiries", value: stats.totalEnquiries, accent: "text-white" },
    { label: "New Enquiries", value: stats.newEnquiries, accent: "text-blue-400" },
    { label: "Contacted", value: stats.contactedEnquiries, accent: "text-amber-400" },
    { label: "Converted Leads", value: stats.convertedLeads, accent: "text-emerald-400" },
    { label: "Total Projects", value: stats.totalProjects, accent: "text-violet-400" },
    { label: "Active Services", value: stats.activeServices, accent: "text-cyan-400" },
  ];

  return (
    <div className="flex min-h-screen bg-[#08090D] text-white">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-68 flex-col border-r border-white/[0.08] bg-[#0B0D13] transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <MairaaLogo href="/" variant="dark" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1 text-zinc-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-gradient-to-r from-violet-600/25 to-blue-600/15 text-white border border-violet-500/35"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.08] p-4 space-y-3">
          <div className="rounded-xl bg-[#11131A] p-3 text-xs">
            <p className="font-semibold text-white truncate">
              {profile.full_name || "Administrator"}
            </p>
            <p className="text-zinc-400 truncate">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.08] bg-[#08090D]/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-lg border border-white/10 p-2 text-zinc-300 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-white sm:text-xl">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-zinc-400">
                Mairaa Technologies Control Plane
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchAllData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#11131A] px-3.5 py-2 text-xs text-zinc-300 hover:text-white"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-violet-400"
            >
              View Live Site
            </Link>
          </div>
        </header>

        {/* Notification Toast */}
        {toast && (
          <div className="mx-4 mt-4 sm:mx-8">
            <div
              role="status"
              className={cn(
                "flex items-center gap-2 rounded-xl border px-4 py-3 text-sm",
                toast.isError
                  ? "border-red-500/40 bg-red-500/15 text-red-200"
                  : "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
              )}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{toast.msg}</span>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">
          {/* 1. OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {kpiCards.map((card) => (
                  <div key={card.label} className="glass-panel rounded-2xl p-5">
                    <p className="text-xs text-zinc-400">{card.label}</p>
                    <p
                      className={cn(
                        "mt-2 font-display text-3xl font-bold",
                        card.accent
                      )}
                    >
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold text-white">
                      Latest Enquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("leads")}
                      className="text-xs text-violet-400 hover:underline"
                    >
                      Manage All →
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {leads.slice(0, 5).map((lead) => (
                      <div
                        key={lead.id}
                        className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#08090D] px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-white">
                            {lead.full_name}
                          </p>
                          <p className="text-zinc-400">
                            {lead.service_requested} • {lead.budget}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase text-violet-300">
                          {lead.status}
                        </span>
                      </div>
                    ))}
                    {leads.length === 0 && (
                      <p className="text-xs text-zinc-500">
                        No enquiries submitted yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <h2 className="font-display text-lg font-semibold text-white">
                    Recent Activity Logs
                  </h2>
                  <div className="mt-4 space-y-3">
                    {activityLogs.slice(0, 6).map((log) => (
                      <div
                        key={log.id}
                        className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#08090D] px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-medium text-zinc-200">
                            {log.action.replace(/_/g, " ")}
                          </p>
                          <p className="text-zinc-500">
                            {log.actor_email || "System"} • {log.entity_type}
                          </p>
                        </div>
                        <span className="text-zinc-500">
                          {formatDate(log.created_at)}
                        </span>
                      </div>
                    ))}
                    {activityLogs.length === 0 && (
                      <p className="text-xs text-zinc-500">
                        Activity logs will appear here as admins and visitors
                        interact with the platform.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. LEADS */}
          {activeTab === "leads" && (
            <LeadsManager
              leads={leads}
              onRefresh={fetchAllData}
              onNotify={notify}
            />
          )}

          {/* 3. PROJECTS */}
          {activeTab === "projects" && (
            <ProjectsManager
              projects={projects}
              onRefresh={fetchAllData}
              onNotify={notify}
            />
          )}

          {/* 4. SERVICES */}
          {activeTab === "services" && (
            <ServicesManager
              services={services}
              onRefresh={fetchAllData}
              onNotify={notify}
            />
          )}

          {/* 5. TESTIMONIALS */}
          {activeTab === "testimonials" && (
            <TestimonialsManager
              testimonials={testimonials}
              onRefresh={fetchAllData}
              onNotify={notify}
            />
          )}

          {/* 6. MEDIA */}
          {activeTab === "media" && (
            <MediaManager
              files={mediaFiles}
              onRefresh={fetchAllData}
              onNotify={notify}
            />
          )}

          {/* 7. ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="glass-panel rounded-2xl p-6">
                  <p className="text-xs text-zinc-400">Lead Conversion Rate</p>
                  <p className="mt-2 font-display text-3xl font-bold text-emerald-400">
                    {conversionRate}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="text-xs text-zinc-400">Qualified Pipeline</p>
                  <p className="mt-2 font-display text-3xl font-bold text-violet-400">
                    {stats.qualifiedEnquiries}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6">
                  <p className="text-xs text-zinc-400">Published Projects</p>
                  <p className="mt-2 font-display text-3xl font-bold text-blue-400">
                    {stats.publishedProjects} / {stats.totalProjects}
                  </p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-white">
                  Enquiries by Requested Service
                </h2>
                {serviceBreakdown.length === 0 ? (
                  <p className="text-xs text-zinc-500">
                    No enquiry data available yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {serviceBreakdown.map(([serviceName, count]) => {
                      const pct = Math.max(
                        8,
                        Math.round(
                          (count / Math.max(stats.totalEnquiries, 1)) * 100
                        )
                      );
                      return (
                        <div key={serviceName} className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-zinc-200">{serviceName}</span>
                            <span className="font-mono text-zinc-400">
                              {count} leads
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#08090D] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 8. SETTINGS */}
          {activeTab === "settings" && (
            <form
              onSubmit={handleSaveSettings}
              className="glass-panel max-w-4xl rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <h2 className="font-display text-xl font-bold text-white">
                Website & Contact Settings
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-zinc-400">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.company_name}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        company_name: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">Tagline</label>
                  <input
                    type="text"
                    required
                    value={settingsForm.tagline}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        tagline: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    Company Email
                  </label>
                  <input
                    type="email"
                    required
                    value={settingsForm.company_email}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        company_email: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    WhatsApp Number (digits with country code)
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.whatsapp_number}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        whatsapp_number: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.phone_number}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        phone_number: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    Company Address
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.company_address}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        company_address: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5 space-y-4">
                <h3 className="font-display text-base font-semibold text-white">
                  Social Links
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(["linkedin", "instagram", "x", "github"] as const).map(
                    (network) => (
                      <div key={network}>
                        <label className="block text-xs uppercase text-zinc-400">
                          {network}
                        </label>
                        <input
                          type="text"
                          value={settingsForm.social_links?.[network] || ""}
                          onChange={(e) =>
                            setSettingsForm((p) => ({
                              ...p,
                              social_links: {
                                ...p.social_links,
                                [network]: e.target.value,
                              },
                            }))
                          }
                          className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5 space-y-4">
                <h3 className="font-display text-base font-semibold text-white">
                  SEO Configuration
                </h3>
                <div>
                  <label className="block text-xs text-zinc-400">
                    Default SEO Title
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.seo_title}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        seo_title: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    Default Meta Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={settingsForm.seo_description}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        seo_description: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400">
                    SEO Keywords (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={keywordsText}
                    onChange={(e) => setKeywordsText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
                >
                  {savingSettings ? "Saving Settings..." : "Save Website Settings"}
                </button>
              </div>
            </form>
          )}

          {/* 9. ADMIN PROFILE */}
          {activeTab === "profile" && (
            <form
              onSubmit={handleUpdateProfile}
              className="glass-panel max-w-xl rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-xl font-bold text-white">
                Admin Profile
              </h2>
              <div>
                <label className="block text-xs text-zinc-400">Email</label>
                <input
                  type="email"
                  disabled
                  value={profile.email}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D]/60 px-3.5 py-2.5 text-sm text-zinc-400"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400">Role</label>
                <input
                  type="text"
                  disabled
                  value={profile.role.toUpperCase()}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D]/60 px-3.5 py-2.5 font-mono text-xs text-violet-300"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={fullNameInput}
                  onChange={(e) => setFullNameInput(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400">
                  New Password (optional, min 8 characters)
                </label>
                <input
                  type="password"
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#08090D] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-60"
              >
                {savingProfile ? "Updating..." : "Update Profile"}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
