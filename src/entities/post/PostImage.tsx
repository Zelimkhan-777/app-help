import { useEffect, useState } from 'react'
import { supabase } from '../../shared/api/supabase'

export function PostImage({ postId, className = '' }: { postId: string; className?: string }) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    let active = true
    if (!supabase) return
    void (async () => {
      const { data: image } = await supabase
        .from('post_images')
        .select('storage_path')
        .eq('post_id', postId)
        .order('position')
        .limit(1)
        .maybeSingle()
      if (!image || !active) return
      const { data } = await supabase.storage
        .from('post-images')
        .createSignedUrl(image.storage_path as string, 60 * 60)
      if (active) setUrl(data?.signedUrl ?? null)
    })()
    return () => {
      active = false
    }
  }, [postId])
  if (!url) return null
  return (
    <img
      src={url}
      alt="Фото публикации"
      className={`h-40 w-full rounded-2xl object-cover ${className}`}
      onError={(event) => {
        event.currentTarget.replaceWith(document.createElement('span'))
      }}
    />
  )
}
