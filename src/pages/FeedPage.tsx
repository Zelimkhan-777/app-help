import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { PostCard } from '../entities/post/PostCard'
import { usePosts } from '../entities/post/queries'
import type { PostType } from '../entities/post/model'
const filters: { label: string; value?: PostType }[] = [
  { label: 'Все рядом' },
  { label: 'Нужна помощь', value: 'need' },
  { label: 'Предлагают', value: 'offer' },
  { label: 'Отдают', value: 'give' },
]
export function FeedPage() {
  const { data, isLoading, isError, refetch } = usePosts()
  const [type, setType] = useState<PostType>()
  const posts = data?.filter((post) => !type || post.type === type) ?? []
  return (
    <section className="max-w-3xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#4d7764]">Рядом с вами</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            Лента публикаций
          </h1>
          <p className="mt-3 text-[#66726b]">Небольшие дела и помощь от людей поблизости.</p>
        </div>
        <Link
          to="/posts/new"
          className="hidden items-center gap-2 rounded-xl bg-[#245a42] px-4 py-3 text-sm font-semibold text-white sm:inline-flex"
        >
          <Plus size={18} />
          Создать
        </Link>
      </div>
      <div
        role="tablist"
        className="-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
      >
        {filters.map((filter) => (
          <button
            role="tab"
            aria-selected={type === filter.value}
            key={filter.label}
            onClick={() => setType(filter.value)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm ${type === filter.value ? 'bg-[#245a42] text-white' : 'bg-white text-[#4c5951] ring-1 ring-[#e0e5dd]'}`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      {isLoading && (
        <div className="mt-8 space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-3xl bg-[#e9ede6]" />
          ))}
        </div>
      )}
      {isError && (
        <div className="mt-8 rounded-2xl bg-[#fff2ef] p-5 text-sm">
          <p>Не удалось загрузить публикации.</p>
          <button onClick={() => void refetch()} className="mt-3 font-semibold text-[#8f4136]">
            Повторить
          </button>
        </div>
      )}
      {!isLoading && !isError && posts.length === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed border-[#cad5cb] bg-[#fbfcf9] p-10 text-center">
          <h2 className="text-lg font-semibold">По этому фильтру ничего нет</h2>
          <p className="mt-2 text-sm text-[#6b766f]">
            Попробуйте другой тип публикаций или создайте свою.
          </p>
          <button
            onClick={() => setType(undefined)}
            className="mt-4 text-sm font-semibold text-[#245a42]"
          >
            Показать все
          </button>
        </div>
      )}
      {!isLoading && !isError && posts.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </section>
  )
}
