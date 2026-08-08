import { Clock3, MapPin, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Post } from './model'
import { typeLabels } from './model'
import { PostImage } from './PostImage'
export function PostCard({ post }: { post: Post }) {
  const reward =
    post.rewardType === 'paid'
      ? `${post.rewardAmount?.toLocaleString('ru-RU')} ₽`
      : post.rewardType === 'free'
        ? 'Бесплатно'
        : 'Договоримся'
  const minutes = Math.max(1, Math.floor((Date.now() - +new Date(post.createdAt)) / 60e3))
  return (
    <article className="min-w-0 rounded-3xl bg-white p-5 ring-1 ring-[#e3e8e1] transition-shadow hover:shadow-lg hover:shadow-[#304133]/5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#4d7764]">{typeLabels[post.type]}</p>
          <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-6">{post.title}</h2>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e8f1e8] text-sm font-semibold text-[#315f49]">
          {post.authorName[0]}
        </span>
      </div>
      <PostImage postId={post.id} className="mt-4" />
      <p className="mt-3 line-clamp-2 text-sm leading-5 text-[#647168]">{post.description}</p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#657169]">
        <span className="flex items-center gap-1.5 font-medium text-[#355f49]">
          <Tag size={15} />
          {reward}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin size={15} />
          {post.locationLabel}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock3 size={15} />
          {minutes < 60 ? `${minutes} мин назад` : `${Math.floor(minutes / 60)} ч назад`}
        </span>
      </div>
      <div className="mt-5 flex justify-between border-t border-[#edf0eb] pt-4">
        <span className="min-w-0 truncate text-sm text-[#6e786f]">{post.authorName}</span>
        <Link to={`/posts/${post.id}`} className="shrink-0 text-sm font-semibold text-[#245a42]">
          Открыть →
        </Link>
      </div>
    </article>
  )
}
