// pages/SingleClassesPage.tsx (Container)
import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getClassDetail, type ClassDetail } from '../api/ClassesApi'
import { SingleItemStateView } from '../../Shared/components/SingleItemStateView'
import { SingleClassesView } from '../components/SingleClassesView'

export default function SingleClassesPage() {
  const { index } = useParams()
  const [item, setItem] = useState<ClassDetail | null>(null)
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
    const controller = new AbortController()
    controllerRef.current = controller

        if (!index) return

    getClassDetail(index)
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
        setError(err instanceof Error ? err.message : 'Failed to load Class')
      })
    return () => {
      controller.abort()
      if (controllerRef.current === controller) {
        controllerRef.current = null
      }
    }
  }, [index, retryCounter])

  return (
    <SingleItemStateView
      isLoading={isLoading}
      isAborted={isAborted}
      error={error}
      hasItem={Boolean(item)}
      emptyText="Class not found"
      onAbort={handleAbort}
      onRetry={handleRetry}
    >
      {item && <SingleClassesView item={item} />}
    </SingleItemStateView>
  )
}
