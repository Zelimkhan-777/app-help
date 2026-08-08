import { Component, type ErrorInfo, type ReactNode } from 'react'

type State = { hasError: boolean }
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }
  static getDerivedStateFromError(): State {
    return { hasError: true }
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    /* errors can be reported here when monitoring is connected */
  }
  render() {
    if (this.state.hasError)
      return (
        <main className="grid min-h-svh place-items-center bg-[#f7f8f4] p-6 text-center">
          <div>
            <h1 className="text-2xl font-semibold">Что-то пошло не так</h1>
            <p className="mt-2 text-[#68756d]">Попробуйте обновить страницу.</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-[#245a42] px-4 py-3 font-semibold text-white"
            >
              Обновить
            </button>
          </div>
        </main>
      )
    return this.props.children
  }
}
