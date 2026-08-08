import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useConversations } from '../entities/chat/queries'
export function ChatsPage() {
  const { data = [], isLoading } = useConversations()
  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm font-medium text-[#4d7764]">Общение</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">Чаты</h1>
      {isLoading ? (
        <div className="mt-8 h-20 animate-pulse rounded-2xl bg-[#e9ede6]" />
      ) : data.length ? (
        <div className="mt-7 overflow-hidden rounded-3xl bg-white ring-1 ring-[#e5e9e2]">
          {data.map((chat) => (
            <Link
              key={chat.id}
              to={`/chats/${chat.id}`}
              className="flex items-center gap-3 border-b border-[#edf0eb] p-4 last:border-0"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e8f1e8] font-semibold text-[#315f49]">
                {chat.title[0]}
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block">{chat.title}</strong>
                <span className="block truncate text-sm text-[#6c776f]">{chat.lastMessage}</span>
              </span>
              {chat.unreadCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#245a42] px-1 text-xs text-white">
                  {chat.unreadCount}
                </span>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-white p-8 text-center ring-1 ring-[#e5e9e2]">
          <MessageCircle className="mx-auto text-[#4d7764]" />
          <h2 className="mt-3 text-lg font-semibold">Диалогов пока нет</h2>
          <p className="mt-1 text-sm text-[#6b766f]">
            Откликнитесь на публикацию — здесь появится чат.
          </p>
        </div>
      )}
    </section>
  )
}
