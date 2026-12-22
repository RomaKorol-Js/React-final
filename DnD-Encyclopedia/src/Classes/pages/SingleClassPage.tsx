import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getClassDetail, type ClassDetail } from '../api/ClassesApi'
import ClassCoreComponent from '../components/ClassDetailComponent'
import ClassProficienciesComponent from '../components/ClassProficienciesComponent'
import ClassSpellComponent from '../components/ClassSpellComponent'

export default function SingleClassesPage() {
  const { index } = useParams()
  const [item, setItem] = useState<ClassDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAborted, setIsAboirted] = useState(false)
  const [retryCounter, setRetryCounter] = useState(0)

  const controllerRef = useRef<AbortController | null>(null)

  const handleRetry = () => {
    setRetryCounter((prev) => prev + 1)
  }
  const handleAbort = () => {
    controllerRef.current?.abort()
    setIsLoading(false)
    setIsAboirted(true)
  }
  useEffect(() => {
    const controller = new AbortController()
    controllerRef.current = controller

    if (!index) return

    getClassDetail(index)
      .then((data) => {
        if (controller.signal.aborted) return
        setItem(data)
        setIsAboirted(false)
        setIsLoading(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setIsLoading(false)
        setIsAboirted(false)
        setError(err instanceof Error ? err.message : 'Failed to load Class')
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
        <p className="list-status">Class not found</p>
      </section>
    )
  }

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h1 className="Hightlight">{item.name}</h1>

        <div className="detail-grid">
          <ClassCoreComponent item={item} />
          <ClassProficienciesComponent item={item} />
        </div>
        <ClassSpellComponent item={item} />
      </div>
    </section>
  )
}
