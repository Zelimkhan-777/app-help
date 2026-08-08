export function OnboardingPage() {
  return (
    <main className="grid min-h-svh place-items-center bg-[#f7f8f4] p-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-7 shadow-sm">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf2e9] text-2xl">
          👋
        </span>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Как вас зовут?
        </h1>
        <p className="mt-2 text-[#657169]">
          Так вас будут видеть соседи. Email останется приватным.
        </p>
        <input
          className="mt-7 w-full rounded-xl border border-[#dbe1d9] px-4 py-3"
          placeholder="Ваше имя"
        />
        <button className="mt-3 w-full rounded-xl bg-[#245a42] py-3 font-medium text-white">
          Продолжить
        </button>
      </section>
    </main>
  );
}
