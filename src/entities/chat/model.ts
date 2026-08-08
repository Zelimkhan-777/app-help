export interface Conversation {
  id: string
  title: string
  postTitle: string
  lastMessage: string
  updatedAt: string
  unreadCount: number
}
export interface Message {
  id: string
  conversationId: string
  sender: 'me' | 'other'
  body: string
  createdAt: string
  deliveredAt: string | null
}
