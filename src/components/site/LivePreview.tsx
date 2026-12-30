'use client'
import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function LivePreview() {
  const router = useRouter()
  const [inPanel, setInPanel] = useState(true)
  useEffect(() => setInPanel(window.self !== window.top), [])
  return (<>
    <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={typeof window === 'undefined' ? '' : window.location.origin} />
    {!inPanel && <p className="drafting on">You are seeing unpublished changes. <a href="/next/exit-preview">Back to the live site</a></p>}
  </>)
}
