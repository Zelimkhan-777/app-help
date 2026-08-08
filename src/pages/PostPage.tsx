import { Clock3, MapPin, Tag } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { typeLabels } from "../entities/post/model";
import { usePost, useUpdatePost } from "../entities/post/queries";
import { ResponsePanel } from "../features/respond-to-post/ResponsePanel";
export function PostPage() {
  const { postId = "" } = useParams();
  const { data: post, isLoading } = usePost(postId);
  const update = useUpdatePost();
  if (isLoading)
    return <div className="h-80 animate-pulse rounded-3xl bg-[#e9ede6]" />;
  if (!post)
    return (
      <section>
        <h1 className="text-2xl font-semibold">Публикация не найдена</h1>
        <Link to="/" className="mt-4 inline-block text-[#245a42]">
          Вернуться в ленту
        </Link>
      </section>
    );
  const reward =
    post.rewardType === "paid"
      ? `${post.rewardAmount?.toLocaleString("ru-RU")} ₽`
      : post.rewardType === "free"
        ? "Бесплатно"
        : "Договоримся";
  return (
    <section className="mx-auto max-w-2xl">
      <Link to="/" className="text-sm font-medium text-[#4d7764]">
        ← Все публикации
      </Link>
      <article className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-[#e3e8e1] sm:p-8">
        <p className="text-sm font-semibold text-[#4d7764]">
          {typeLabels[post.type]} · {post.category}
        </p>
        <div className="mt-4 flex items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">
            {post.title}
          </h1>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e8f1e8] font-semibold text-[#315f49]">
            {post.authorName[0]}
          </span>
        </div>
        <p className="mt-6 whitespace-pre-wrap leading-7 text-[#4d5951]">
          {post.description}
        </p>
        <div className="mt-7 grid gap-3 border-y border-[#ebefea] py-5 text-sm text-[#5d6c62]">
          <span className="flex items-center gap-2">
            <Tag size={17} className="text-[#245a42]" />
            {reward}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={17} className="text-[#245a42]" />
            {post.locationLabel}
          </span>
          <span className="flex items-center gap-2">
            <Clock3 size={17} className="text-[#245a42]" />
            Актуально до{" "}
            {new Intl.DateTimeFormat("ru-RU", {
              day: "numeric",
              month: "long",
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date(post.expiresAt))}
          </span>
        </div>
        {post.authorName === "Вы" ? (
          <button
            onClick={() =>
              update.mutate({ id: post.id, patch: { status: "completed" } })
            }
            disabled={post.status !== "active"}
            className="mt-6 w-full rounded-xl bg-[#245a42] py-3.5 font-semibold text-white disabled:bg-[#dce3db]"
          >
            {post.status === "completed"
              ? "Задача завершена"
              : "Завершить задачу"}
          </button>
        ) : null}
        <ResponsePanel postId={post.id} isAuthor={post.authorName === "Вы"} postTitle={post.title} available={post.status === "active"} />
      </article>
    </section>
  );
}
