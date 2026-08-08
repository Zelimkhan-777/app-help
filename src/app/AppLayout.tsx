import { NavLink, Outlet } from 'react-router-dom'
import {
  ArrowUpRight,
  House,
  Map,
  MessageCircle,
  Plus,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useAuth } from '../features/auth/useAuth'

const navItems = [
  { to: '/', label: 'Лента', Icon: House, end: true },
  { to: '/map', label: 'Карта', Icon: Map },
  { to: '/chats', label: 'Чаты', Icon: MessageCircle },
  { to: '/profile', label: 'Профиль', Icon: UserRound },
]

export function AppLayout() {
  const { session } = useAuth()
  const account = session?.user.email?.split('@')[0] ?? null
  return (
    <div className="min-h-svh bg-[#f7f8f4] pb-20 text-[#1f2925] lg:pb-0">
      <header className="sticky top-0 z-10 border-b border-[#e5e8e0]/80 bg-[#f7f8f4]/90 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between">
          <Brand />
          <NavLink
            to={account ? '/profile' : '/auth'}
            className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-medium shadow-sm ring-1 ring-[#e1e5dc]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#dcebdd] text-xs text-[#315f49]">
              {account?.[0]?.toUpperCase() ?? '?'}
            </span>
            {account ?? 'Войти'}
          </NavLink>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] lg:grid lg:min-h-svh lg:grid-cols-[230px_minmax(0,1fr)_260px] lg:gap-8 lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-0 flex h-svh flex-col border-r border-[#e1e6df] py-8 pr-7">
            <Brand />
            <nav className="mt-12 space-y-2">
              {navItems.map((item) => (
                <DesktopNavigationItem key={item.to} {...item} />
              ))}
            </nav>
            <NavLink
              to="/posts/new"
              className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#245a42] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e4c37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245a42]"
            >
              <Plus size={18} strokeWidth={2.5} />
              Создать публикацию
            </NavLink>
            <NavLink
              to={account ? '/profile' : '/auth'}
              className="mt-auto flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-[#e2e7df]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dcebdd]">
                {account?.[0]?.toUpperCase() ?? '?'}
              </span>
              <span className="min-w-0 text-sm">
                <strong className="block truncate">{account ?? 'Войдите в Рядом'}</strong>
                <span className="text-[#6f7b73]">{account ? 'Ваш профиль' : 'Авторизация'}</span>
              </span>
            </NavLink>
          </div>
        </aside>

        <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-10 lg:px-0 lg:py-12">
          <Outlet />
        </main>

        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-4 py-12">
            <div className="rounded-3xl bg-[#eaf2e9] p-5">
              <p className="text-sm font-semibold text-[#315f49]">Ваш район</p>
              <p className="mt-1 text-lg font-semibold">Укажите место</p>
              <p className="mt-2 text-sm leading-5 text-[#557062]">
                Покажем задачи рядом, не раскрывая точный адрес.
              </p>
              <button className="mt-4 rounded-xl bg-white px-3 py-2 text-sm font-medium text-[#285a43] shadow-sm">
                Выбрать район
              </button>
            </div>
            <div className="rounded-3xl bg-white p-5 ring-1 ring-[#e2e7df]">
              <p className="font-semibold">Как это работает</p>
              <ol className="mt-3 space-y-3 text-sm text-[#68756d]">
                <li className="flex gap-2">
                  <span className="font-semibold text-[#245a42]">1</span> Находите помощь поблизости
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-[#245a42]">2</span> Откликайтесь и общайтесь
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-[#245a42]">3</span> Помогайте друг другу
                </li>
              </ol>
            </div>
          </div>
        </aside>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-[#e4e7df] bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between">
          {navItems.slice(0, 2).map((item) => (
            <MobileNavigationItem key={item.to} {...item} />
          ))}
          <NavLink
            to="/posts/new"
            aria-label="Создать публикацию"
            className="-mt-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#245a42] text-white shadow-lg shadow-[#245a42]/20"
          >
            <Plus size={26} strokeWidth={2.25} />
          </NavLink>
          {navItems.slice(2).map((item) => (
            <MobileNavigationItem key={item.to} {...item} />
          ))}
        </div>
      </nav>
    </div>
  )
}

function Brand() {
  return (
    <NavLink to="/" className="flex items-center gap-2 font-semibold tracking-tight">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#245a42] text-white">
        <ArrowUpRight size={20} />
      </span>
      <span className="text-lg">Рядом</span>
    </NavLink>
  )
}
function DesktopNavigationItem({
  to,
  label,
  Icon,
  end,
}: {
  to: string
  label: string
  Icon: LucideIcon
  end?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${isActive ? 'bg-[#e5f0e6] font-semibold text-[#245a42]' : 'text-[#617068] hover:bg-white hover:text-[#1f2925]'}`
      }
    >
      <Icon size={19} strokeWidth={1.8} />
      {label}
    </NavLink>
  )
}
function MobileNavigationItem({
  to,
  label,
  Icon,
  end,
}: {
  to: string
  label: string
  Icon: LucideIcon
  end?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex min-w-14 flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-xs ${isActive ? 'font-semibold text-[#245a42]' : 'text-[#77817b]'}`
      }
    >
      <Icon size={19} strokeWidth={1.8} />
      {label}
    </NavLink>
  )
}
