import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMessages, useSendMessage } from '../entities/chat/queries'
export function ConversationPage() {
  const { conversationId = '' } = useParams()
  const { data: messages = [] } = useMessages(conversationId)
  const send = useSendMessage()
  const [body, setBody] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const text = body.trim()
    if (!text) return
    send.mutate({ conversationId, body: text })
    setBody('')
  }
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-2xl flex-col">
      <Link to="/chats" className="text-sm font-medium text-[#4d7764]">
        ← Все чаты
      </Link>
      <header className="mt-4 border-b border-[#e4e9e3] pb-4">
        <h1 className="text-xl font-semibold">Анна</h1>
        <p className="text-sm text-[#6b766f]">Нужно помочь разгрузить мебель</p>
      </header>
      <div className="flex flex-1 flex-col justify-end gap-3 py-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-5 ${message.sender === 'me' ? 'ml-auto rounded-br-md bg-[#245a42] text-white' : 'rounded-bl-md bg-white ring-1 ring-[#e4e9e3]'}`}
          >
            {message.body}
            <span
              className={`ml-2 text-xs ${message.sender === 'me' ? 'text-[#d7ead9]' : 'text-[#849087]'}`}
            >
              {new Intl.DateTimeFormat('ru-RU', {
                hour: '2-digit',
                minute: '2-digit',
              }).format(new Date(message.createdAt))}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-[#e4e9e3] pt-4">
        <input
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={2000}
          placeholder="Сообщение…"
          className="control"
        />
        <button
          aria-label="Отправить"
          disabled={!body.trim() || send.isPending}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#245a42] text-white disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  )
}
