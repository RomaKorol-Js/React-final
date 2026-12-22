import type { ReactNode } from 'react'

type SingleItemStateViewProps = {
  isLoading: boolean
  isAborted: boolean
  error: string | null
  hasItem: boolean
  emptyText: string
  onAbort: () => void
  onRetry: () => void
  children: ReactNode
}

export function SingleItemStateView({
  isLoading,
  isAborted,
  error,
  hasItem,
  emptyText,
  onAbort,
  onRetry,
  children,
}: SingleItemStateViewProps) {
  if (isLoading) {
    return (
      <section aria-busy="true">
        <p className="loading-handler">Loading...</p>
        <button className="Basic-button" onClick={onAbort}>
          Stop loading
        </button>
      </section>
    )
  }

  if (isAborted) {
    return (
      <section aria-busy="true">
        <p className="loading-handler">Loading was cancelled</p>
        <button className="Basic-button" onClick={onRetry}>
          Retry
        </button>
      </section>
    )
  }

  if (error) {
    return (
      <section className="detail-page" role="alert">
        <p className="list-status">{error}</p>
      </section>
    )
  }

  if (!hasItem) {
    return (
      <section className="detail-page">
        <p className="list-status">{emptyText}</p>
      </section>
    )
  }

  return <>{children}</>
}
