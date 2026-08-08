import { useQuery } from '@tanstack/react-query'
import { getCurrentProfile } from './api'
export const useCurrentProfile = () =>
  useQuery({ queryKey: ['current-profile'], queryFn: getCurrentProfile })
