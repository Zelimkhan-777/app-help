import { Check, X } from 'lucide-react'
import { useCreateResponse, useResponses, useUpdateResponse } from '../../entities/response/queries'
import { useNavigate } from 'react-router-dom'
import { chatApi } from '../../entities/chat/api'
export function ResponsePanel({
  postId,
  isAuthor,
  postTitle,
  available,
}: {
  postId: string
  isAuthor: boolean
  postTitle: string
  available: boolean
}) {
  const { data: responses = [] } = useResponses(postId)
  const create = useCreateResponse()
  const update = useUpdateResponse()
  const navigate = useNavigate()
  const mine = responses.find((response) => response.userName === 'Вы')
  const accept = async (id: string, name: string) => {
    await update.mutateAsync({ id, status: 'accepted', postId })
    const conversation = await chatApi.createForResponse({ postId, title: name, postTitle })
    navigate(conversation ? `/chats/${conversation.id}` : '/chats')
  }
  if (!isAuthor)
    return (
      <div className="mt-6">
        <button
          onClick={() => create.mutate(postId)}
          disabled={!available || Boolean(mine) || create.isPending}
          className="w-full rounded-xl bg-[#245a42] py-3.5 font-semibold text-white disabled:bg-[#dce3db]"
        >
          {!available
            ? 'Публикация больше не активна'
            : mine?.status === 'pending'
              ? 'Отклик отправлен'
              : mine?.status === 'accepted'
                ? 'Вас выбрали'
                : 'Откликнуться'}
        </button>
        {create.error && (
          <p className="mt-2 text-center text-sm text-[#a44a3d]">{create.error.message}</p>
        )}
      </div>
    )
  return (
    <section className="mt-6 border-t border-[#ebefea] pt-5">
      <h2 className="font-semibold">Отклики ({responses.length})</h2>
      {responses.length === 0 ? (
        <p className="mt-2 text-sm text-[#718078]">Пока никто не откликнулся.</p>
      ) : (
        <div className="mt-3 space-y-2">
          {responses.map((response) => (
            <div
              key={response.id}
              className="flex items-center justify-between rounded-xl bg-[#f5f8f4] p-3"
            >
              <span className="text-sm font-medium">{response.userName}</span>
              {response.status === 'pending' && available ? (
                <span className="flex gap-2">
                  <button
                    aria-label="Принять"
                    onClick={() => void accept(response.id, response.userName)}
                    className="rounded-lg bg-[#245a42] p-2 text-white"
                  >
                    <Check size={16} />
                  </button>
                  <button
                    aria-label="Отклонить"
                    onClick={() => update.mutate({ id: response.id, status: 'rejected', postId })}
                    className="rounded-lg bg-white p-2 text-[#738078]"
                  >
                    <X size={16} />
                  </button>
                </span>
              ) : (
                <span className="text-xs text-[#68756d]">
                  {response.status === 'accepted' ? 'Принят' : 'Отклонён'}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
