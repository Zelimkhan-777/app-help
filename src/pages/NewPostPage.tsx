import { ImagePlus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  categories,
  type PostType,
  type RewardType,
} from "../entities/post/model";
import { useCreatePost } from "../entities/post/queries";
import { uploadPostImages } from "../entities/post/api";
export function NewPostPage() {
  const navigate = useNavigate();
  const createPost = useCreatePost();
  const [type, setType] = useState<PostType>("need");
  const [rewardType, setRewardType] = useState<RewardType>("free");
  const [photos, setPhotos] = useState<File[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const form = new FormData(event.currentTarget);
    try { const post = await createPost.mutateAsync({
      title: String(form.get("title")),
      description: String(form.get("description")),
      type,
      category: String(form.get("category")),
      rewardType,
      rewardAmount: rewardType === "paid" ? Number(form.get("amount")) : null,
      locationLabel: "В вашем районе",
      expiresAt: new Date(
        Date.now() + Number(form.get("expires")) * 36e5,
      ).toISOString(),
    });
    await uploadPostImages(post.id, photos); navigate(`/posts/${post.id}`); } catch (error) { const message = typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Не удалось опубликовать задачу.'; setSubmitError(message) }
  };
  return (
    <section className="mx-auto max-w-2xl">
      <button
        onClick={() => navigate(-1)}
        className="text-sm font-medium text-[#4d7764]"
      >
        ← Назад
      </button>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Новая публикация
      </h1>
      <p className="mt-2 text-[#68756d]">
        Коротко опишите, что нужно или что вы можете предложить.
      </p>
      <form
        onSubmit={submit}
        className="mt-8 space-y-7 rounded-3xl bg-white p-5 ring-1 ring-[#e3e8e1] sm:p-7"
      >
        <Field label="Тип публикации">
          <div className="grid grid-cols-3 gap-2">
            {(["need", "offer", "give"] as PostType[]).map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setType(item)}
                className={`rounded-xl px-2 py-3 text-sm ${type === item ? "bg-[#e5f0e6] font-semibold text-[#245a42]" : "bg-[#f6f8f5] text-[#69756d]"}`}
              >
                {item === "need"
                  ? "Нужна помощь"
                  : item === "offer"
                    ? "Предлагаю"
                    : "Отдаю"}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Что случилось?">
          <input
            required
            name="title"
            maxLength={120}
            placeholder="Например, помочь перенести мебель"
            className="control"
          />
        </Field>
        <Field label="Описание">
          <textarea
            required
            name="description"
            minLength={10}
            maxLength={1000}
            rows={4}
            placeholder="Расскажите детали: когда, какая помощь нужна…"
            className="control resize-none"
          />
          <p className="mt-1 text-xs font-normal text-[#78837c]">Минимум 10 символов.</p>
        </Field>
        <Field label="Категория">
          <select name="category" className="control">
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Фото — необязательно">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#cbd6cb] p-4 text-sm text-[#53705d]">
            <ImagePlus size={20} />
            {photos.length
              ? `Выбрано: ${photos.length} из 5`
              : "Добавить до 5 фотографий"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              onChange={(e) =>
                setPhotos(Array.from(e.target.files ?? []).slice(0, 5))
              }
            />
          </label>
        </Field>
        <Field label="Вознаграждение">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["free", "Бесплатно"],
                ["paid", "Заплачу"],
                ["negotiable", "Договоримся"],
              ] as const
            ).map(([item, label]) => (
              <button
                type="button"
                key={item}
                onClick={() => setRewardType(item)}
                className={`rounded-xl px-2 py-3 text-sm ${rewardType === item ? "bg-[#e5f0e6] font-semibold text-[#245a42]" : "bg-[#f6f8f5]"}`}
              >
                {label}
              </button>
            ))}
          </div>
          {rewardType === "paid" && (
            <input
              required
              min="1"
              name="amount"
              type="number"
              placeholder="Сумма, ₽"
              className="control mt-3"
            />
          )}
        </Field>
        <Field label="Актуально">
          <select name="expires" className="control">
            <option value="12">Сегодня</option>
            <option value="24">Сутки</option>
            <option value="72">Три дня</option>
            <option value="168">Неделю</option>
          </select>
        </Field>
        {submitError && <p className="rounded-xl bg-[#fff2ef] p-3 text-sm text-[#92483c]">{submitError}</p>}
        <button
          disabled={createPost.isPending}
          className="w-full rounded-xl bg-[#245a42] py-3.5 font-semibold text-white disabled:opacity-60"
        >
          {createPost.isPending ? "Публикуем…" : "Опубликовать"}
        </button>
      </form>
    </section>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <div className="mt-2">{children}</div>
    </label>
  );
}
