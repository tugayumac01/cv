"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setIsLoading(false);

    if (!response.ok) {
      setError("Invalid password");
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="mx-auto flex min-h-screen w-[min(460px,92vw)] items-center py-14">
      <section className="glass-card w-full p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">Admin</p>
        <h1 className="mt-3 text-2xl font-semibold text-white">Content Login</h1>
        <p className="mt-2 text-sm text-zinc-300">Use your admin password to manage blog posts.</p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <label className="space-y-2 text-sm text-zinc-300">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-sm text-white outline-none transition focus:border-cyan-300/70"
            />
          </label>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </button>

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        </form>
      </section>
    </main>
  );
}
