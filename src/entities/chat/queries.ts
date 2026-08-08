import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { chatApi } from './api'
const key = ['chats']
export const useConversations = () => useQuery({ queryKey: key, queryFn: chatApi.list })
export const useMessages = (id: string) =>
  useQuery({ queryKey: [...key, id], queryFn: () => chatApi.messages(id) })
export function useSendMessage() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: chatApi.send,
    onSuccess: (_, input) => {
      void client.invalidateQueries({
        queryKey: [...key, input.conversationId],
      })
      void client.invalidateQueries({ queryKey: key })
    },
  })
}
