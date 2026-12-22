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

  const controllerRef = useRef<AbortController | null>(null)

  const handleAbort = () => {
    controllerRef.current?.abort()
    setIsLoading(false)
  }

  useEffect(() => {
    if (!index) return

    const controller = new AbortController()
    controllerRef.current = controller
    getMonsterDetail(index)
      .then((data) => {
        if (controller.signal.aborted) return
        setItem(data)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setIsLoading(false)
        setError(err instanceof Error ? err.message : 'Failed to load monster')
      })

    return () => {
      controller.abort()
      if (controllerRef.current == controller) {
        controllerRef.current = null
      }
    }
  }, [index])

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
