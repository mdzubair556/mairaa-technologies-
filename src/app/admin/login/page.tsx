import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { MairaaLogo } from "@/components/layout/MairaaLogo";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import { verifyAdminSession } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, auth] = await Promise.all([
    searchParams,
    verifyAdminSession(),
  ]);

  if (auth.authorized) {
    redirect("/admin/dashboard");
  }

  const { isConfigured } = getSupabasePublicConfig();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#08090D] text-white px-4 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]"
      />
      <div className="relative mb-8">
        <MairaaLogo variant="dark" />
      </div>
      <div className="relative w-full max-w-md flex justify-center">
        <AdminLoginForm
          supabaseConfigured={isConfigured}
          initialError={error}
        />
      </div>
    </div>
  );
}
