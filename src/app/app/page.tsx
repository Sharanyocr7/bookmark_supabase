"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type Bookmark = {
  id: string;
  title: string;
  url: string;
  created_at?: string;
};

export default function AppPage() {
  const router = useRouter();

  const [email, setEmail] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(async () => {
    const { data, error } = await supabase
      .from("bookmarks")
      .select("id,title,url,created_at")
      .order("created_at", { ascending: false });

    if (!error && data) setBookmarks(data);
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;

      if (!data.session) {
        router.push("/");
        return;
      }

      setEmail(data.session.user.email ?? null);
      setLoading(false);
      await fetchBookmarks();
    })();

    const channel = supabase
      .channel("realtime-bookmarks")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        () => fetchBookmarks()
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, [router, fetchBookmarks]);

  const addBookmark = async () => {
    const t = title.trim();
    const u = url.trim();
    if (!t || !u) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase.from("bookmarks").insert({
      title: t,
      url: u,
      user_id: user.id,
    });

    if (!error) {
      setTitle("");
      setUrl("");
      // realtime will refresh, but we can also refresh instantly
      await fetchBookmarks();
    }
  };

  const deleteBookmark = async (id: string) => {
    await supabase.from("bookmarks").delete().eq("id", id);
    // realtime will refresh
  };

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Smart Bookmark</p>
          <h2 className="text-xl font-semibold">
            {email ? `Welcome ${email}` : "Bookmarks"}
          </h2>
        </div>

        <button onClick={logout} className="rounded-lg border px-3 py-2 text-sm">
          Logout
        </button>
      </div>

      <div className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-5">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="rounded-lg border p-2 sm:col-span-2"
          />
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="rounded-lg border p-2 sm:col-span-2"
          />
          <button
            onClick={addBookmark}
            className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            Add
          </button>
        </div>

        <div className="mt-6">
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : bookmarks.length === 0 ? (
            <p className="text-gray-500">No bookmarks yet. Add your first one.</p>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-xl border p-3"
                >
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium hover:underline"
                  >
                    {b.title}
                  </a>
                  <button
                    onClick={() => deleteBookmark(b.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
