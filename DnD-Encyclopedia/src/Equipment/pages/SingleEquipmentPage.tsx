import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getEquipmentDetail, type EquipmentDetail } from '../api/EquipmentApi'
import EquipmentStatsComponent from '../components/EquipmentStatsComponent'
import EquipmentCategoriesComponent from '../components/EquipmentsCategoriesComponent'
import EquipmentDetailsBoxComponent from '../components/EquipmentDetailsBoxComponent'

export default function SingleEquipmentPage() {
  const { index } = useParams()
  const [item, setItem] = useState<EquipmentDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAborted, setIsAborted] = useState(false)
  const [retryCounter, setRetryCounter] = useState(0)

  const controllerRef = useRef<AbortController | null>(null)

  const handleRetry = () => {
    setRetryCounter((prev) => prev + 1)
  }
  const handleAbort = () => {
    controllerRef.current?.abort()
    setIsLoading(false)
    setIsAborted(true)
  }

  useEffect(() => {
    if (!index) return

    const controller = new AbortController()
    controllerRef.current = controller
    getEquipmentDetail(index)
      .then((data) => {
        if (controller.signal.aborted) return
        setItem(data)
        setIsAborted(false)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setIsAborted(false)
        setIsLoading(false)
        setError(
          err instanceof Error ? err.message : 'Failed to load Equipment',
        )
      })

    return () => {
      controller.abort()
      if (controllerRef.current === controller) {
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
        <p className="list-status">Equipment not found</p>
      </section>
    )
  }

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>
        <p className="detail-sub">{item.equipment_category.name}</p>

        <div className="detail-grid">
          <EquipmentStatsComponent item={item} />
          <EquipmentCategoriesComponent item={item} />
        </div>

        <EquipmentDetailsBoxComponent item={item} />
      </div>
    </section>
  )
}
