export interface Review {
  id: string
  fromName: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string | null
  createdAt: string
}
export const demoReviews: Review[] = [
  {
    id: 'review-1',
    fromName: 'Анна',
    rating: 5,
    comment: 'Очень выручил с переездом, приехал вовремя.',
    createdAt: '2026-08-01T12:00:00.000Z',
  },
  {
    id: 'review-2',
    fromName: 'Михаил',
    rating: 5,
    comment: 'Всё быстро и аккуратно. Спасибо!',
    createdAt: '2026-07-23T12:00:00.000Z',
  },
]
