export function ChatsPage() {
  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm font-medium text-[#4d7764]">Общение</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">Чаты</h1>
      <div className="mt-8 rounded-3xl bg-white p-8 text-center ring-1 ring-[#e5e9e2]">
        <span className="text-3xl">◌</span>
        <h2 className="mt-3 text-lg font-semibold">Диалогов пока нет</h2>
        <p className="mt-1 text-sm text-[#6b766f]">
          Откликнитесь на публикацию — здесь появится чат.
        </p>
      </div>
    </section>
  );
}
