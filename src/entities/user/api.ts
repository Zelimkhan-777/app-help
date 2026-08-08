import { supabase } from '../../shared/api/supabase'
export interface Profile {
  id: string
  displayName: string
  bio: string | null
  createdAt: string
}
export async function getCurrentProfile(): Promise<Profile | null> {
  if (!supabase)
    return {
      id: 'demo-user',
      displayName: 'Вы',
      bio: 'Помогаю людям рядом, когда могу.',
      createdAt: '2026-08-01T00:00:00.000Z',
    }
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, bio, created_at')
    .eq('id', user.id)
    .maybeSingle()
  if (error) throw error
  return data
    ? {
        id: data.id as string,
        displayName: data.display_name as string,
        bio: data.bio as string | null,
        createdAt: data.created_at as string,
      }
    : null
}
