import { CalendarDays, Star } from 'lucide-react'
import { usePosts } from '../entities/post/queries'
import { PostCard } from '../entities/post/PostCard'
import { demoReviews } from '../entities/review/model'
import { useCurrentProfile } from '../entities/user/queries'
import { useAuth } from '../features/auth/useAuth'
export function ProfilePage() {
  const { data: posts = [] } = usePosts()
  const { data: profile } = useCurrentProfile()
  const { session } = useAuth()
  const mine = posts.filter((post) => post.authorId === session?.user.id)
  const rating = (
    demoReviews.reduce((sum, review) => sum + review.rating, 0) / demoReviews.length
  ).toFixed(1)
  const name = profile?.displayName ?? 'Вы'
  return (
    <section className="mx-auto max-w-3xl">
      <p className="text-sm font-medium text-[#4d7764]">Ваше пространство</p>
      <div className="mt-4 rounded-3xl bg-white p-6 ring-1 ring-[#e5e9e2] sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-[#dbeade] text-2xl font-semibold text-[#315f49]">
            {name[0]}
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
            <p className="mt-1 text-sm text-[#68736b]">
              {profile?.bio ?? 'Помогаю людям рядом, когда могу.'}
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-[#68736b]">
              <CalendarDays size={15} />С нами с августа 2026
            </p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#edf0eb] pt-5 text-center">
          <div>
            <p className="flex items-center justify-center gap-1 font-semibold text-[#245a42]">
              <Star size={16} fill="currentColor" />
              {rating}
            </p>
            <p className="mt-1 text-xs text-[#748077]">{demoReviews.length} отзыва</p>
          </div>
          <div>
            <p className="font-semibold">
              {mine.filter((post) => post.status === 'completed').length}
            </p>
            <p className="mt-1 text-xs text-[#748077]">завершено</p>
          </div>
          <div>
            <p className="font-semibold">
              {mine.filter((post) => post.status === 'active').length}
            </p>
            <p className="mt-1 text-xs text-[#748077]">активно</p>
          </div>
        </div>
      </div>
      <h2 className="mt-10 text-xl font-semibold">Активные публикации</h2>
      {mine.filter((post) => post.status === 'active').length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {mine
            .filter((post) => post.status === 'active')
            .map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
        </div>
      ) : (
        <p className="mt-3 rounded-2xl bg-white p-5 text-sm text-[#6c776f] ring-1 ring-[#e5e9e2]">
          У вас пока нет активных публикаций.
        </p>
      )}
      <h2 className="mt-10 text-xl font-semibold">Отзывы</h2>
      <div className="mt-4 space-y-3">
        {demoReviews.map((review) => (
          <article key={review.id} className="rounded-2xl bg-white p-5 ring-1 ring-[#e5e9e2]">
            <div className="flex items-center justify-between">
              <strong>{review.fromName}</strong>
              <span className="flex gap-0.5 text-[#d39824]">
                {Array.from({ length: review.rating }, (_, index) => (
                  <Star key={index} size={15} fill="currentColor" />
                ))}
              </span>
            </div>
            {review.comment && (
              <p className="mt-2 text-sm leading-5 text-[#647168]">{review.comment}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
