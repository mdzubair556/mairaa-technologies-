import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { verifyAdminSession } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const auth = await verifyAdminSession();

  if (!auth.authorized || !auth.profile) {
    if (auth.reason === "forbidden") {
      redirect("/admin/login?error=forbidden");
    }
    redirect("/admin/login");
  }

  return <AdminDashboardClient initialProfile={auth.profile} />;
}
