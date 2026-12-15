import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Profile } from "@/types";
import { getSupabasePublicConfig, isSupabaseServiceConfigured } from "./config";

export async function createServerSupabaseClient() {
  const { url, anonKey, isConfigured } = getSupabasePublicConfig();
  if (!isConfigured) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component where setting cookies is ignored.
        }
      },
    },
  });
}

/**
 * Server-only privileged Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Never import this module into client components.
 */
export function createServiceRoleClient() {
  const { url } = getSupabasePublicConfig();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";

  if (!isSupabaseServiceConfigured()) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export interface AdminAuthResult {
  authorized: boolean;
  reason?: "not_configured" | "unauthenticated" | "forbidden";
  userId?: string;
  email?: string;
  profile?: Profile;
}

export async function verifyAdminSession(): Promise<AdminAuthResult> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { authorized: false, reason: "not_configured" };
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { authorized: false, reason: "unauthenticated" };
  }

  const adminClient = createServiceRoleClient() ?? supabase;
  const { data: profile, error: profileError } = await adminClient
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || profile.role !== "admin") {
    return {
      authorized: false,
      reason: "forbidden",
      userId: user.id,
      email: user.email,
    };
  }

  return {
    authorized: true,
    userId: user.id,
    email: user.email,
    profile: profile as Profile,
  };
}
