'use client'
import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

/** Only for editors: shows unpublished changes, and refreshes the page while they type in the CMS. */
export function Voorbeeldbalk({ server }: { server: string }) {
  const router = useRouter()
  const [inCms, zet] = useState(true)
  useEffect(() => zet(window.self !== window.top), [])
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={server} />
      {inCms ? null : <p className="voorbeeldbalk">U bekijkt een voorbeeld met wijzigingen die nog niet online staan. <a href="/voorbeeld/stop">Stop voorbeeld</a></p>}
    </>
  )
}
