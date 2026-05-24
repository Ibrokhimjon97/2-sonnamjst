"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";

const DEMO_USER = "admin";
const DEMO_PASS = "admin123";

export default function AdminLogin() {
  const router = useRouter();
  const { setIsAdmin, isAdmin } = useContent();
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("admin123");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === DEMO_USER && pass === DEMO_PASS) {
      setIsAdmin(true);
      router.push("/admin");
    } else {
      setError("Foydalanuvchi yoki parol noto'g'ri");
    }
  };

  return (
    <div className="hero-grad min-h-[calc(100vh-180px)]">
      <div className="container py-16">
        <div className="mx-auto max-w-md">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-brand-700 hover:text-brand-900"
          >
            <Icon name="ArrowLeft" className="h-4 w-4" /> Saytga qaytish
          </Link>
          <div className="card">
            <div className="text-center">
              <span className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon name="ShieldCheck" className="h-7 w-7" />
              </span>
              <h1 className="mt-4 font-display text-2xl font-bold text-brand-900">
                Admin panelga kirish
              </h1>
              <p className="mt-1 text-sm text-brand-700/70">
                Sayt kontentini boshqarish uchun avtorizatsiyadan o'ting
              </p>
            </div>

            {isAdmin && (
              <div className="mt-6 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">
                Siz allaqachon kirgansiz.{" "}
                <Link href="/admin" className="font-semibold underline">
                  Admin paneliga o'tish
                </Link>
              </div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="label">Foydalanuvchi</label>
                <input
                  className="input"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
              <div>
                <label className="label">Parol</label>
                <input
                  className="input"
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}
              <button type="submit" className="btn-primary w-full">
                <Icon name="LogIn" className="h-4 w-4" /> Kirish
              </button>
            </form>

            <div className="mt-6 rounded-xl border border-dashed border-brand-200 bg-brand-50/40 p-3 text-xs text-brand-700/80">
              <strong className="text-brand-800">Demo login:</strong>
              <div>
                Foydalanuvchi: <code>admin</code>, Parol: <code>admin123</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
