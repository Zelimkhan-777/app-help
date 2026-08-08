import { Link } from "react-router-dom";

export function AuthPage() {
  return (
    <main className="grid min-h-svh place-items-center bg-[#f7f8f4] p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-[#2d3f32]/5 ring-1 ring-[#e5e8e1] sm:p-8">
        <Link to="/" className="text-sm text-[#4d7764]">
          ← На главную
        </Link>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">
          Добро пожаловать
        </h1>
        <p className="mt-2 text-[#647068]">
          Войдите, чтобы публиковать задачи и отвечать людям рядом.
        </p>
        <form className="mt-7 space-y-4">
          <label className="block text-sm font-medium">
            Email
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-[#dbe1d9] px-4 py-3 outline-none placeholder:text-[#a3aaa4] focus:border-[#245a42]"
            />
          </label>
          <label className="block text-sm font-medium">
            Пароль
            <input
              type="password"
              placeholder="Не менее 8 символов"
              className="mt-2 w-full rounded-xl border border-[#dbe1d9] px-4 py-3 outline-none placeholder:text-[#a3aaa4] focus:border-[#245a42]"
            />
          </label>
          <button
            type="button"
            className="w-full rounded-xl bg-[#245a42] py-3 font-medium text-white"
          >
            Продолжить
          </button>
        </form>
        <p className="mt-5 text-center text-xs text-[#879088]">
          Подключите Supabase через переменные окружения, чтобы включить
          авторизацию.
        </p>
      </section>
    </main>
  );
}
