export type ResponseStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled'
export interface Response {
  id: string
  postId: string
  userName: string
  status: ResponseStatus
  createdAt: string
}
