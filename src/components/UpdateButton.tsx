import { useEffect, useState } from 'react'

/** Checks for a new version each time the app is opened, and offers it. */
export function UpdateButton() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null)

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    const sw = navigator.serviceWorker
    let reg: ServiceWorkerRegistration | undefined
    const check = () => { if (document.visibilityState === 'visible') reg?.update().catch(() => {}) }
    // With no controller this is the first install, not an update.
    const offer = (w: ServiceWorker | null) => { if (w && sw.controller) setWaiting(w) }

    sw.register('./sw.js', { updateViaCache: 'none' }).then((r) => {
      reg = r
      offer(r.waiting)
      r.addEventListener('updatefound', () => {
        const w = r.installing
        w?.addEventListener('statechange', () => { if (w.state === 'installed') offer(w) })
      })
      check()
    }).catch(() => {})
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])

  if (!waiting) return null
  const update = () => {
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
    waiting.postMessage('update')
  }
  return (
    <div className="update" role="status">
      <span>A new version is ready.</span>
      <button className="go" onClick={update}>Update</button>
    </div>
  )
}
