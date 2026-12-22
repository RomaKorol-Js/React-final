import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getSpellDetail, type SpellDetail } from '../api/SpellApi'
import { SingleItemStateView } from '../../Shared/components/SingleItemStateView'
import SingleSpellView from '../components/SingleSpellView'

export default function SingleSpellsPage() {
  const { index } = useParams()
  const [item, setItem] = useState<SpellDetail | null>(null)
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

    getSpellDetail(index, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setItem(data)
        setIsLoading(false)
        setIsAborted(false)
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setIsLoading(false)
        setIsAborted(false)
        setError(err instanceof Error ? err.message : 'Failed to load spell')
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
      emptyText="Spell not found"
      onAbort={handleAbort}
      onRetry={handleRetry}
    >
      {item && <SingleSpellView item={item} />}
    </SingleItemStateView>
  )
}
