export type PostType = 'need' | 'offer' | 'give'
export type RewardType = 'free' | 'paid' | 'negotiable'
export type PostStatus = 'active' | 'in_progress' | 'completed' | 'expired' | 'cancelled'
export interface Post {
  id: string
  authorId?: string
  authorName: string
  title: string
  description: string
  type: PostType
  category: string
  rewardType: RewardType
  rewardAmount: number | null
  locationLabel: string
  publicLatitude?: number
  publicLongitude?: number
  createdAt: string
  expiresAt: string
  status: PostStatus
  imageUrl?: string
}
export const categories = [
  'Бытовая помощь',
  'Транспорт',
  'Техника',
  'Доставка',
  'Вещи',
  'Животные',
  'Обучение',
  'Другое',
] as const
export const typeLabels: Record<PostType, string> = {
  need: 'Нужна помощь',
  offer: 'Предлагаю помощь',
  give: 'Отдаю',
}
