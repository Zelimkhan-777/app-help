import type { Response, ResponseStatus } from './model'
const key = 'ryadom-demo-responses'
const currentUser = 'Вы'
function read(): Response[] { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) as Response[] : [] }
function write(responses: Response[]) { localStorage.setItem(key, JSON.stringify(responses)) }
export const responsesApi = {
  list: async (postId: string) => read().filter((response) => response.postId === postId),
  create: async (postId: string) => { const responses = read(); if (responses.some((response) => response.postId === postId && response.userName === currentUser && ['pending', 'accepted'].includes(response.status))) throw new Error('Вы уже откликнулись на эту публикацию.'); const response: Response = { id: crypto.randomUUID(), postId, userName: currentUser, status: 'pending', createdAt: new Date().toISOString() }; write([...responses, response]); return response },
  update: async (id: string, status: ResponseStatus) => { const responses = read().map((response) => response.id === id ? { ...response, status } : response); write(responses); return responses.find((response) => response.id === id) ?? null },
}
