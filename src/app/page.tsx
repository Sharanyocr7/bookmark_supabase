"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.push("/app");
    });
  }, [router]);

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/app` },
    });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4">
      <div className="rounded-3xl border bg-white p-8 shadow-sm">
        <p className="text-sm text-gray-500">Smart Bookmark</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-gray-600">
          Google OAuth • Private bookmarks • Realtime sync
        </p>

        <button
          onClick={login}
          className="mt-6 w-full rounded-2xl bg-black px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          Continue with Google
        </button>
      </div>
    </main>
  );
}
