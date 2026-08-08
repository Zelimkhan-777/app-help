import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { postsApi } from './api'
import type { Post } from './model'
const key = ['posts']
export const usePosts = () => useQuery({ queryKey: key, queryFn: postsApi.list })
export const usePost = (id: string) =>
  useQuery({ queryKey: [...key, id], queryFn: () => postsApi.get(id) })
export function useCreatePost() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: postsApi.create,
    onSuccess: () => client.invalidateQueries({ queryKey: key }),
  })
}
export function useUpdatePost() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Post> }) => postsApi.update(id, patch),
    onSuccess: (_, input) => {
      void client.invalidateQueries({ queryKey: key })
      void client.invalidateQueries({ queryKey: [...key, input.id] })
    },
  })
}
