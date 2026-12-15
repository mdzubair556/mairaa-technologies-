"use client";

import { AlertCircle, Loader2, Lock, Mail, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export function AdminLoginForm({
  supabaseConfigured,
  initialError,
}: {
  supabaseConfigured: boolean;
  initialError?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(() => {
    if (initialError === "forbidden") {
      return "This account does not have administrator privileges (profiles.role must be 'admin').";
    }
    return null;
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!supabaseConfigured) {
      setErrorMsg(
        "Supabase credentials are not configured yet. Follow the README instructions to set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg("Unable to initialize Supabase authentication client.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setErrorMsg("Unexpected authentication error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
      {!supabaseConfigured && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <p className="font-semibold text-amber-100">
              Supabase Setup Required
            </p>
            <p className="mt-1">
              Add your Supabase URL and keys in <code>.env.local</code>, run{" "}
              <code>supabase/migrations/001_initial_schema.sql</code>, create an
              admin user in Supabase Auth, and promote their role to{" "}
              <code>&apos;admin&apos;</code> in <code>public.profiles</code>.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleLogin}
        className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5 shadow-[0_25px_80px_-20px_rgba(139,92,246,0.28)]"
      >
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-400">
            Authorized Personnel Only
          </span>
          <h1 className="font-display text-2xl font-bold text-white">
            Admin Console Sign In
          </h1>
          <p className="text-xs text-zinc-400">
            Authenticate with your Supabase administrator account.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Admin Email
          </label>
          <div className="relative mt-2">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mairaatechnologies.com"
              className="w-full rounded-xl border border-white/10 bg-[#08090D] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-medium uppercase tracking-wider text-zinc-300"
          >
            Password
          </label>
          <div className="relative mt-2">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-white/10 bg-[#08090D] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all hover:brightness-110 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying Credentials...
            </>
          ) : (
            "Sign In to Dashboard"
          )}
        </button>

        <div className="pt-2 text-center">
          <Link
            href="/"
            className="text-xs text-zinc-400 hover:text-white transition-colors"
          >
            ← Return to Public Website
          </Link>
        </div>
      </form>
    </div>
  );
}
