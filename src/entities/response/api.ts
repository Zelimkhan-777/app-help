import type { Response, ResponseStatus } from './model'
import { supabase } from '../../shared/api/supabase'
const key = 'ryadom-demo-responses'
const currentUser = 'Вы'
function read(): Response[] {
  const saved = localStorage.getItem(key)
  return saved ? (JSON.parse(saved) as Response[]) : []
}
function write(responses: Response[]) {
  localStorage.setItem(key, JSON.stringify(responses))
}
export const responsesApi = {
  list: async (postId: string) => {
    if (!supabase) return read().filter((response) => response.postId === postId)
    const { data, error } = await supabase
      .from('responses')
      .select('id, post_id, user_id, status, created_at')
      .eq('post_id', postId)
    if (error) throw error
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return (data ?? []).map((item) => ({
      id: item.id as string,
      postId: item.post_id as string,
      userName: item.user_id === user?.id ? currentUser : 'Участник',
      status: item.status as ResponseStatus,
      createdAt: item.created_at as string,
    }))
  },
  create: async (postId: string) => {
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Войдите, чтобы откликнуться.')
      const { data, error } = await supabase
        .from('responses')
        .insert({ post_id: postId, user_id: user.id })
        .select('id, status, created_at')
        .single()
      if (error || !data) throw error ?? new Error('Не удалось отправить отклик.')
      return {
        id: data.id as string,
        postId,
        userName: currentUser,
        status: data.status as ResponseStatus,
        createdAt: data.created_at as string,
      }
    }
    const responses = read()
    if (
      responses.some(
        (response) =>
          response.postId === postId &&
          response.userName === currentUser &&
          ['pending', 'accepted'].includes(response.status)
      )
    )
      throw new Error('Вы уже откликнулись на эту публикацию.')
    const response: Response = {
      id: crypto.randomUUID(),
      postId,
      userName: currentUser,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    write([...responses, response])
    return response
  },
  update: async (id: string, status: ResponseStatus) => {
    if (supabase) {
      const { error } =
        status === 'accepted'
          ? await supabase.rpc('accept_response', { response_id: id })
          : await supabase.rpc('reject_response', { response_id: id })
      if (error) throw error
      return null
    }
    const responses = read().map((response) =>
      response.id === id ? { ...response, status } : response
    )
    write(responses)
    return responses.find((response) => response.id === id) ?? null
  },
}
