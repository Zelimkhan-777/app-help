import type { Post } from './model'
import { supabase } from '../../shared/api/supabase'
const storageKey = 'ryadom-demo-posts'
const seedPosts: Post[] = [
  {
    id: 'seed-1',
    authorName: 'Анна',
    title: 'Нужно помочь разгрузить мебель',
    description: 'Нужен один человек примерно на час. Подъём на второй этаж, лифт есть.',
    type: 'need',
    category: 'Бытовая помощь',
    rewardType: 'paid',
    rewardAmount: 1000,
    locationLabel: 'В вашем районе',
    publicLatitude: 55.751,
    publicLongitude: 37.615,
    createdAt: new Date(Date.now() - 18 * 60e3).toISOString(),
    expiresAt: new Date(Date.now() + 8 * 36e5).toISOString(),
    status: 'active',
  },
  {
    id: 'seed-2',
    authorName: 'Михаил',
    title: 'Отдам детское кресло',
    description: 'В хорошем состоянии, подойдёт ребёнку от 9 до 18 кг.',
    type: 'give',
    category: 'Вещи',
    rewardType: 'free',
    rewardAmount: null,
    locationLabel: 'В вашем районе',
    publicLatitude: 55.764,
    publicLongitude: 37.63,
    createdAt: new Date(Date.now() - 55 * 60e3).toISOString(),
    expiresAt: new Date(Date.now() + 2 * 864e5).toISOString(),
    status: 'active',
  },
  {
    id: 'seed-3',
    authorName: 'Сергей',
    title: 'Помогу настроить компьютер',
    description: 'Установлю программы, помогу с Wi-Fi или принтером после работы.',
    type: 'offer',
    category: 'Техника',
    rewardType: 'negotiable',
    rewardAmount: null,
    locationLabel: 'В вашем районе',
    publicLatitude: 55.741,
    publicLongitude: 37.642,
    createdAt: new Date(Date.now() - 2 * 36e5).toISOString(),
    expiresAt: new Date(Date.now() + 18 * 36e5).toISOString(),
    status: 'active',
  },
]
function read(): Post[] {
  const saved = localStorage.getItem(storageKey)
  return saved ? (JSON.parse(saved) as Post[]) : seedPosts
}
function write(posts: Post[]) {
  localStorage.setItem(storageKey, JSON.stringify(posts))
}
type PublicPostRow = {
  id: string
  author_name: string
  title: string
  description: string
  type: Post['type']
  category: string
  reward_type: Post['rewardType']
  reward_amount: number | null
  location_label: string
  public_latitude: number | null
  public_longitude: number | null
  created_at: string
  expires_at: string
  status: Post['status']
}
function mapPublicPost(row: PublicPostRow): Post {
  return {
    id: row.id,
    authorId: (row as PublicPostRow & { author_id: string }).author_id,
    authorName: row.author_name,
    title: row.title,
    description: row.description,
    type: row.type,
    category: row.category,
    rewardType: row.reward_type,
    rewardAmount: row.reward_amount,
    locationLabel: row.location_label,
    publicLatitude: row.public_latitude ?? undefined,
    publicLongitude: row.public_longitude ?? undefined,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    status: row.status,
  }
}
async function list() {
  if (!supabase) return read().sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
  const { data, error } = await supabase.rpc('list_active_posts')
  if (error) throw error
  return (data as PublicPostRow[]).map(mapPublicPost)
}
async function create(post: Omit<Post, 'id' | 'authorName' | 'createdAt' | 'status'>) {
  if (!supabase) {
    const next: Post = {
      ...post,
      id: crypto.randomUUID(),
      authorName: 'Вы',
      createdAt: new Date().toISOString(),
      status: 'active',
    }
    write([next, ...read()])
    return next
  }
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error('Войдите, чтобы создать публикацию.')
  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id')
    .eq('title', post.category)
    .maybeSingle()
  if (categoryError) throw new Error(`Не удалось получить категории: ${categoryError.message}`)
  if (!category)
    throw new Error(
      'Категории не найдены в базе. Примените миграцию 20260808210000_seed_categories.sql.'
    )
  const { data, error } = await supabase
    .from('posts')
    .insert({
      author_id: user.id,
      title: post.title,
      description: post.description,
      type: post.type,
      category_id: category.id,
      reward_type: post.rewardType,
      reward_amount: post.rewardAmount,
      expires_at: post.expiresAt,
      public_location_label: post.locationLabel,
    })
    .select('id')
    .single()
  if (error || !data) throw error ?? new Error('Не удалось создать публикацию.')
  return {
    ...post,
    id: data.id as string,
    authorName: 'Вы',
    createdAt: new Date().toISOString(),
    status: 'active' as const,
  }
}
export const postsApi = {
  list,
  get: async (id: string) => (await list()).find((post) => post.id === id) ?? null,
  create,
  update: async (id: string, patch: Partial<Post>) => {
    const posts = read().map((post) => (post.id === id ? { ...post, ...patch } : post))
    write(posts)
    return posts.find((post) => post.id === id) ?? null
  },
}

export async function uploadPostImages(postId: string, files: File[]) {
  const client = supabase
  if (!client || files.length === 0) return
  const {
    data: { user },
  } = await client.auth.getUser()
  if (!user) throw new Error('Войдите, чтобы добавить фотографии.')
  await Promise.all(
    files.slice(0, 5).map(async (file, position) => {
      if (
        !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
        file.size > 5 * 1024 * 1024
      )
        throw new Error('Фото должно быть JPEG, PNG или WebP размером до 5 МБ.')
      const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
      const storagePath = `${user.id}/${postId}/${crypto.randomUUID()}.${extension}`
      const { error: uploadError } = await client.storage
        .from('post-images')
        .upload(storagePath, file, { contentType: file.type, upsert: false })
      if (uploadError) throw uploadError
      const { error: dbError } = await client
        .from('post_images')
        .insert({ post_id: postId, storage_path: storagePath, position })
      if (dbError) throw dbError
    })
  )
}
