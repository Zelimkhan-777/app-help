import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { responsesApi } from './api'
import type { ResponseStatus } from './model'
const key = ['responses']
export const useResponses = (postId: string) =>
  useQuery({
    queryKey: [...key, postId],
    queryFn: () => responsesApi.list(postId),
  })
export function useCreateResponse() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: responsesApi.create,
    onSuccess: (_, inputPostId) => client.invalidateQueries({ queryKey: [...key, inputPostId] }),
  })
}
export function useUpdateResponse() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      status,
      postId: _postId,
    }: {
      id: string
      status: ResponseStatus
      postId: string
    }) => responsesApi.update(id, status),
    onSuccess: (_, input) => client.invalidateQueries({ queryKey: [...key, input.postId] }),
  })
}
