import { Link } from "react-router-dom";

const filters = ["Все рядом", "Нужна помощь", "Предлагают", "Отдают"];

export function FeedPage() {
  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm font-medium text-[#4d7764]">Рядом с вами</p>
      <div className="mt-1 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Добрые дела —<br />в двух шагах
          </h1>
          <p className="mt-3 max-w-md text-[#66726b]">
            Находите небольшие задачи и помощь от людей поблизости.
          </p>
        </div>
        <button className="mb-1 shrink-0 rounded-full border border-[#d8ded5] bg-white px-3 py-2 text-sm">
          ⌖ Район
        </button>
      </div>
      <div className="-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {filters.map((filter, index) => (
          <button
            key={filter}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm ${index === 0 ? "bg-[#245a42] text-white" : "bg-white text-[#4c5951] ring-1 ring-[#e0e5dd]"}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="mt-10 rounded-3xl border border-dashed border-[#cad5cb] bg-[#fbfcf9] px-6 py-12 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf2e9] text-2xl">
          ⌁
        </span>
        <h2 className="mt-4 text-xl font-semibold">
          Поблизости пока ничего нет
        </h2>
        <p className="mt-2 text-sm text-[#6b766f]">
          Станьте первым, кто создаст публикацию.
        </p>
        <Link
          to="/auth"
          className="mt-5 inline-flex rounded-xl bg-[#245a42] px-4 py-3 text-sm font-medium text-white"
        >
          Создать публикацию
        </Link>
      </div>
    </section>
  );
}
