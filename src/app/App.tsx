import { useEffect, useState } from 'react'
import { LabWorkspaceRoute } from '@app/routes/LabWorkspaceRoute'
import { labMetadata } from '@shared/config/lab-metadata'

const DEFAULT_RUNTIME_STATUS = 'Electron bridge not available'

export function App() {
  const [runtimeStatus, setRuntimeStatus] = useState(DEFAULT_RUNTIME_STATUS)
  const [mainMessage, setMainMessage] = useState<string | null>(null)

  useEffect(() => {
    document.title = `${labMetadata.name} - Playlist Lab`

    const api = window.labParallax
    if (!api) {
      return
    }

    let mounted = true

    api.ping()
      .then((message) => {
        if (mounted) {
          setRuntimeStatus(message)
        }
      })
      .catch(() => {
        if (mounted) {
          setRuntimeStatus('Electron bridge unavailable')
        }
      })

    const unsubscribe = api.onMainStatus((message) => {
      if (mounted) {
        setMainMessage(message)
      }
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  return (
    <LabWorkspaceRoute
      mainMessage={mainMessage}
      runtimeStatus={runtimeStatus}
    />
  )
}

export default App
