import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getMonsterDetail, type MonsterDetail } from '../api/MonsterApi'
import StatsComponent from '../components/StatsComponent.tsx'
import SpecialStatsComponent from '../components/SpecialStatsComponent'
import ActionsComponent from '../components/ActionComponent'

export default function SingleMonstersPage() {
  const { index } = useParams()
  const [item, setItem] = useState<MonsterDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAborted, setIsAborted] = useState(false)
  const [retryCounter, setRetryCounter] = useState(0)

  const controllerRef = useRef<AbortController | null>(null)

  const handleAbort = () => {
    controllerRef.current?.abort()
    setIsAborted(true)
    setIsLoading(false)
  }
  const handleRetry = () => {
    setRetryCounter((prev) => prev + 1)
    console.log('retry')
  }

  useEffect(() => {
    if (!index) return

    const controller = new AbortController()
    controllerRef.current = controller
    getMonsterDetail(index)
      .then((data) => {
        if (controller.signal.aborted) return
        setItem(data)
        setIsAborted(false)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setIsLoading(false)
        setIsAborted(false)
        setError(err instanceof Error ? err.message : 'Failed to load monster')
      })

    return () => {
      controller.abort()
      if (controllerRef.current == controller) {
        controllerRef.current = null
      }
    }
  }, [index, retryCounter])

  if (isLoading) {
    return (
      <section aria-busy="true">
        <p className="loading-handler">Loading...</p>
        <button className="Basic-button" onClick={handleAbort}>
          Stop loading
        </button>
      </section>
    )
  }

  if (isAborted) {
    return (
      <section aria-busy="true">
        <p className="loading-handler">Loading was cancelled</p>
        <button className="Basic-button" onClick={handleRetry}>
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

  if (!item) {
    return (
      <section className="detail-page">
        <p className="list-status">Monster not found</p>
      </section>
    )
  }

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">
          {item.size} {item.type} · {item.alignment}
        </p>

        <div className="detail-grid">
          <StatsComponent item={item} />
          <SpecialStatsComponent item={item} />
        </div>

        <ActionsComponent item={item} />
      </div>
    </section>
  )
}
