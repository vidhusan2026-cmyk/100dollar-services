import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react'
import { buttonStyles } from '../ui/buttonStyles'

type Props = {
  children: ReactNode
  /** Changes whenever the route changes, so a new page gets a clean slate. */
  resetKey: string
}

type State = {
  error: Error | null
}

/**
 * Catches unexpected render errors so a single broken page never leaves the
 * visitor on a blank screen or an endless loading state.
 */
export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Page render error:', error, info.componentStack)
  }

  componentDidUpdate(previous: Props) {
    if (previous.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null })
    }
  }

  render() {
    if (!this.state.error) {
      return this.props.children
    }

    return (
      <div className="shell py-16 sm:py-24" role="alert">
        <div className="mx-auto max-w-2xl rounded-2xl glass-panel p-6 sm:p-9">
          <span className="grid size-12 place-items-center rounded-full bg-gold-soft text-gold-deep">
            <AlertTriangle className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-display text-[2rem] leading-tight text-ink sm:text-[2.4rem]">
            This page hit a problem.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The rest of the site is still available. Reload the page to try again, or head back to the
            homepage and pick up from there.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={buttonStyles({ size: 'md' })}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Reload page
            </button>
            <Link to="/" className={buttonStyles({ variant: 'outline', size: 'md' })}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>
          </div>
          <p className="mt-5 text-[0.6875rem] leading-relaxed text-muted">
            If this keeps happening, email{' '}
            <a href="mailto:vidhushan2026@gmail.com" className="font-semibold text-ink underline underline-offset-4">
              vidhushan2026@gmail.com
            </a>{' '}
            and tell us which page you were opening.
          </p>
        </div>
      </div>
    )
  }
}
