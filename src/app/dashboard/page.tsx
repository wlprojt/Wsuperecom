import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import LogoutButton from "./logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#0B1120] text-white">
      <div className="mx-auto max-w-7xl p-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">
                Dashboard
              </h1>

              <p className="mt-2 text-slate-400">
                Welcome back,
              </p>

              <p className="text-lg font-semibold text-cyan-400">
                {user.email}
              </p>
            </div>

            <LogoutButton />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-slate-400">User ID</p>
              <p className="mt-2 break-all text-sm">
                {user.id}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-slate-400">Email Verified</p>
              <p className="mt-2 text-lg font-semibold">
                {user.email_confirmed_at ? "✅ Verified" : "❌ Not Verified"}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-slate-400">Last Sign In</p>
              <p className="mt-2 text-sm">
                {user.last_sign_in_at
                  ? new Date(user.last_sign_in_at).toLocaleString()
                  : "Never"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}