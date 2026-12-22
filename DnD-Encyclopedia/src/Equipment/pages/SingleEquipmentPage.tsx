import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../Shared/styles/main.css'
import { getEquipmentDetail, type EquipmentDetail } from '../api/EquipmentApi'
import { SingleItemStateView } from '../../Shared/components/SingleItemStateView'
import SingleEquipmentView from '../components/SingleEquipmentView'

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

  return (
    <SingleItemStateView
      isLoading={isLoading}
      isAborted={isAborted}
      error={error}
      hasItem={Boolean(item)}
      emptyText="Equipment not found"
      onAbort={handleAbort}
      onRetry={handleRetry}
    >
      {item && <SingleEquipmentView item={item} />}
    </SingleItemStateView>
  )
}
