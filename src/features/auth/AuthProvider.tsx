import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../../shared/api/supabase'

type AuthState = {
  session: Session | null
  loading: boolean
  configured: boolean
}
const AuthContext = createContext<AuthState>({
  session: null,
  loading: true,
  configured: Boolean(supabase),
})
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }
    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession))
    return () => subscription.unsubscribe()
  }, [])
  const value = useMemo(
    () => ({ session, loading, configured: Boolean(supabase) }),
    [session, loading]
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export { AuthContext }
