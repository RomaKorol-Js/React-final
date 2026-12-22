import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getMonsterDetail, type MonsterDetail } from '../api/MonsterApi'
import { SingleItemStateView } from '../../Shared/components/SingleItemStateView'
import SingleMonsterView from '../components/SingleMonsterView'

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
      emptyText="Monster not found"
      onAbort={handleAbort}
      onRetry={handleRetry}
    >
      {item && <SingleMonsterView item={item} />}
    </SingleItemStateView>
  )
}
