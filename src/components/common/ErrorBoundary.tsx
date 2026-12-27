import { Component, type ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-screen flex-col items-center justify-center p-8 text-center">
          <TriangleAlert className="w-12 h-12 text-primary mb-4" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-ink mb-2">오류가 발생했어요</h2>
          <p className="text-sm text-ink-soft mb-6">화면을 새로고침해 주세요.</p>
          <button
            onClick={() => window.location.reload()}
            className="min-h-11 px-6 bg-primary text-white rounded-xl text-sm"
          >
            새로고침
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
