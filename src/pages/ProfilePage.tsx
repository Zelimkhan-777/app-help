import { Link } from "react-router-dom";
export function ProfilePage() {
  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm font-medium text-[#4d7764]">Ваше пространство</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">Профиль</h1>
      <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-[#e5e9e2]">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-[#dbeade] text-xl">
          ?
        </div>
        <h2 className="mt-4 text-xl font-semibold">Войдите в аккаунт</h2>
        <p className="mt-1 text-[#68736b]">
          Создайте профиль, чтобы находить помощь рядом.
        </p>
        <Link
          to="/auth"
          className="mt-5 inline-flex rounded-xl bg-[#245a42] px-4 py-3 text-sm font-medium text-white"
        >
          Войти или зарегистрироваться
        </Link>
      </div>
    </section>
  );
}
