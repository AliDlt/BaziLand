"use client";

import { FormEvent, useState } from "react";

type AuthMode = "login" | "signup";
type AuthMethod = "email" | "phone";

export default function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>("signup");
  const [method, setMethod] = useState<AuthMethod>("email");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [message, setMessage] = useState("برای شروع می‌توانی ثبت‌نام کنی، وارد شوی یا مهمان بازی کنی.");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = method === "email" ? "ایمیل" : "شماره موبایل";
    setMessage(
      mode === "signup"
        ? `حساب ${name || "بازیکن"} با ${label} ${identifier || "وارد شده"} آماده شروع است.`
        : `ورود با ${label} ${identifier || "وارد شده"} انجام شد.`
    );
  }

  function enterAsGuest() {
    setName("مهمان");
    setIdentifier("");
    setMessage("به عنوان کاربر مهمان وارد شدی. رکوردها تا پایان همین نشست نگه داشته می‌شوند.");
  }

  return (
    <section
      id="auth"
      className="rounded-lg border border-white/12 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur"
      aria-label="ورود و ثبت نام"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-cyan-200">حساب بازیکن</p>
          <h2 className="mt-1 text-2xl font-bold text-white">شروع بازی</h2>
        </div>
        <button
          type="button"
          onClick={enterAsGuest}
          className="rounded-md border border-emerald-300/40 px-3 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-300/10"
        >
          ورود مهمان
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 rounded-md bg-slate-950/70 p-1 text-sm">
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`rounded px-3 py-2 font-semibold transition ${mode === "signup" ? "bg-cyan-300 text-slate-950" : "text-slate-300"}`}
        >
          ثبت نام
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`rounded px-3 py-2 font-semibold transition ${mode === "login" ? "bg-cyan-300 text-slate-950" : "text-slate-300"}`}
        >
          ورود
        </button>
      </div>

      <div className="mt-4 flex gap-2 text-sm">
        <button
          type="button"
          onClick={() => setMethod("email")}
          className={`rounded-md px-3 py-2 transition ${method === "email" ? "bg-white text-slate-950" : "bg-white/8 text-slate-200"}`}
        >
          ایمیل
        </button>
        <button
          type="button"
          onClick={() => setMethod("phone")}
          className={`rounded-md px-3 py-2 transition ${method === "phone" ? "bg-white text-slate-950" : "bg-white/8 text-slate-200"}`}
        >
          موبایل
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {mode === "signup" ? (
          <label className="block text-sm text-slate-200">
            نام نمایشی
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-md border border-white/12 bg-slate-950/70 px-3 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
              placeholder="مثلا علی گیمر"
            />
          </label>
        ) : null}
        <label className="block text-sm text-slate-200">
          {method === "email" ? "ایمیل" : "شماره موبایل"}
          <input
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            type={method === "email" ? "email" : "tel"}
            className="mt-2 w-full rounded-md border border-white/12 bg-slate-950/70 px-3 py-3 text-left text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
            dir="ltr"
            placeholder={method === "email" ? "player@example.com" : "09123456789"}
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-md bg-cyan-300 px-4 py-3 font-bold text-slate-950 transition hover:bg-cyan-200"
        >
          {mode === "signup" ? "ساخت حساب" : "ورود به حساب"}
        </button>
      </form>

      <p className="mt-4 min-h-12 rounded-md bg-slate-950/55 p-3 text-sm leading-7 text-slate-300">
        {message}
      </p>
    </section>
  );
}
