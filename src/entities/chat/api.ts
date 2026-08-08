import type { Conversation, Message } from './model'
import { supabase } from '../../shared/api/supabase'
const conversationsKey = 'ryadom-demo-conversations'
const messagesKey = 'ryadom-demo-messages'
const seedConversations: Conversation[] = [
  {
    id: 'demo-chat-1',
    title: 'Анна',
    postTitle: 'Нужно помочь разгрузить мебель',
    lastMessage: 'Спасибо, буду ждать у подъезда.',
    updatedAt: new Date(Date.now() - 8 * 60e3).toISOString(),
    unreadCount: 1,
  },
]
const seedMessages: Message[] = [
  {
    id: 'm1',
    conversationId: 'demo-chat-1',
    sender: 'other',
    body: 'Здравствуйте! Смогу помочь сегодня после 18:00.',
    createdAt: new Date(Date.now() - 20 * 60e3).toISOString(),
    deliveredAt: new Date().toISOString(),
  },
  {
    id: 'm2',
    conversationId: 'demo-chat-1',
    sender: 'me',
    body: 'Отлично, мне подходит. Напишу точный адрес в чате.',
    createdAt: new Date(Date.now() - 15 * 60e3).toISOString(),
    deliveredAt: new Date().toISOString(),
  },
  {
    id: 'm3',
    conversationId: 'demo-chat-1',
    sender: 'other',
    body: 'Спасибо, буду ждать у подъезда.',
    createdAt: new Date(Date.now() - 8 * 60e3).toISOString(),
    deliveredAt: new Date().toISOString(),
  },
]
function get<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key)
  return data ? (JSON.parse(data) as T) : fallback
}
function set<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}
async function list() {
  if (!supabase) return get(conversationsKey, seedConversations)
  const { data, error } = await supabase
    .from('conversation_participants')
    .select('conversation_id, conversations(id, post_id, created_at, posts(title))')
  if (error) throw error
  return (data ?? []).map((item) => {
    const conversation = item.conversations as unknown as {
      id: string
      post_id: string
      created_at: string
      posts: { title: string } | null
    }
    return {
      id: conversation.id,
      title: 'Диалог',
      postTitle: conversation.posts?.title ?? 'Публикация',
      lastMessage: 'Откройте диалог, чтобы начать общение.',
      updatedAt: conversation.created_at,
      unreadCount: 0,
    }
  })
}
async function messages(id: string) {
  if (!supabase)
    return get(messagesKey, seedMessages).filter((message) => message.conversationId === id)
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const { data, error } = await supabase
    .from('messages')
    .select('id, conversation_id, sender_id, body, created_at')
    .eq('conversation_id', id)
    .order('created_at')
  if (error) throw error
  return (data ?? []).map((item) => ({
    id: item.id as string,
    conversationId: item.conversation_id as string,
    sender: item.sender_id === user?.id ? ('me' as const) : ('other' as const),
    body: item.body as string,
    createdAt: item.created_at as string,
    deliveredAt: item.created_at as string,
  }))
}
export const chatApi = {
  list,
  messages,
  createForResponse: async ({
    postId,
    title,
    postTitle,
  }: {
    postId: string
    title: string
    postTitle: string
  }) => {
    if (supabase)
      return {
        id: `post-${postId}`,
        title,
        postTitle,
        lastMessage: '',
        updatedAt: new Date().toISOString(),
        unreadCount: 0,
      }
    const conversations = get(conversationsKey, seedConversations)
    const existing = conversations.find((item) => item.id === `post-${postId}`)
    if (existing) return existing
    const conversation: Conversation = {
      id: `post-${postId}`,
      title,
      postTitle,
      lastMessage: 'Вы приняли отклик. Можно договориться о деталях.',
      updatedAt: new Date().toISOString(),
      unreadCount: 0,
    }
    set(conversationsKey, [conversation, ...conversations])
    return conversation
  },
  send: async ({ conversationId, body }: { conversationId: string; body: string }) => {
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error('Войдите, чтобы отправить сообщение.')
      const { data, error } = await supabase
        .from('messages')
        .insert({ conversation_id: conversationId, sender_id: user.id, body })
        .select('id, created_at')
        .single()
      if (error || !data) throw error ?? new Error('Не удалось отправить сообщение.')
      return {
        id: data.id as string,
        conversationId,
        sender: 'me' as const,
        body,
        createdAt: data.created_at as string,
        deliveredAt: data.created_at as string,
      }
    }
    const message: Message = {
      id: crypto.randomUUID(),
      conversationId,
      sender: 'me',
      body,
      createdAt: new Date().toISOString(),
      deliveredAt: new Date().toISOString(),
    }
    const messages = get(messagesKey, seedMessages)
    set(messagesKey, [...messages, message])
    const conversations = get(conversationsKey, seedConversations).map((conversation) =>
      conversation.id === conversationId
        ? { ...conversation, lastMessage: body, updatedAt: message.createdAt, unreadCount: 0 }
        : conversation
    )
    set(conversationsKey, conversations)
    return message
  },
}
