import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Лента', icon: '⌂', end: true },
  { to: '/map', label: 'Карта', icon: '⌖' },
  { to: '/chats', label: 'Чаты', icon: '◌' },
  { to: '/profile', label: 'Профиль', icon: '☺' },
]

export function AppLayout() {
  return (
    <div className="min-h-svh bg-[#f7f8f4] pb-20 text-[#1f2925] sm:pb-8">
      <header className="sticky top-0 z-10 border-b border-[#e5e8e0]/80 bg-[#f7f8f4]/90 px-4 py-3 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#245a42] text-lg text-white">↗</span>
            Рядом
          </NavLink>
          <NavLink to="/auth" className="rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-[#e1e5dc]">
            Войти
          </NavLink>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10"><Outlet /></main>
      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-[#e4e7df] bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur sm:sticky sm:mx-auto sm:mt-10 sm:max-w-xl sm:rounded-2xl sm:border sm:p-2 sm:shadow-sm">
        <div className="mx-auto flex max-w-md items-center justify-between">
          {navItems.slice(0, 2).map((item) => <NavigationItem key={item.to} {...item} />)}
          <NavLink to="/auth" aria-label="Создать публикацию" className="-mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#245a42] text-3xl font-light text-white shadow-lg shadow-[#245a42]/20">+</NavLink>
          {navItems.slice(2).map((item) => <NavigationItem key={item.to} {...item} />)}
        </div>
      </nav>
    </div>
  )
}

function NavigationItem({ to, label, icon, end }: { to: string; label: string; icon: string; end?: boolean }) {
  return <NavLink to={to} end={end} className={({ isActive }) => `flex min-w-14 flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-xs ${isActive ? 'font-semibold text-[#245a42]' : 'text-[#77817b]'}`}><span className="text-lg leading-none">{icon}</span>{label}</NavLink>
}
