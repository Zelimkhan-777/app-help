import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../shared/api/supabase";
import { useAuth } from "../features/auth/useAuth";
export function AuthPage() {
  const navigate = useNavigate();
  const { configured, session } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  if (session) {
    navigate("/", { replace: true });
    return null;
  }
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError(null);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const result =
      mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    if (mode === "signup") {
      setError("Проверьте почту и подтвердите регистрацию, затем войдите.");
      return;
    }
    navigate("/");
  };
  return (
    <main className="grid min-h-svh place-items-center bg-[#f7f8f4] p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-[#2d3f32]/5 ring-1 ring-[#e5e8e1] sm:p-8">
        <Link to="/" className="text-sm text-[#4d7764]">
          ← На главную
        </Link>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">
          {mode === "signin" ? "С возвращением" : "Создать аккаунт"}
        </h1>
        <p className="mt-2 text-[#647068]">
          Войдите, чтобы публиковать задачи и отвечать людям рядом.
        </p>
        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="block text-sm font-medium">
            Email
            <input
              required
              name="email"
              type="email"
              placeholder="you@example.com"
              className="control mt-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Пароль
            <input
              required
              name="password"
              minLength={8}
              type="password"
              placeholder="Не менее 8 символов"
              className="control mt-2"
            />
          </label>
          {error && (
            <p className="rounded-xl bg-[#fff2ef] p-3 text-sm text-[#92483c]">
              {error}
            </p>
          )}
          <button
            disabled={!configured || loading}
            className="w-full rounded-xl bg-[#245a42] py-3 font-medium text-white disabled:opacity-50"
          >
            {loading
              ? "Подождите…"
              : mode === "signin"
                ? "Войти"
                : "Зарегистрироваться"}
          </button>
        </form>
        <button
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError(null);
          }}
          className="mt-5 w-full text-center text-sm font-medium text-[#245a42]"
        >
          {mode === "signin"
            ? "Нет аккаунта? Зарегистрироваться"
            : "Уже есть аккаунт? Войти"}
        </button>
        {!configured && (
          <p className="mt-5 text-center text-xs text-[#a44a3d]">
            Supabase не настроен.
          </p>
        )}
      </section>
    </main>
  );
}
