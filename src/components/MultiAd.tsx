'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window { adsbygoogle: Record<string, unknown>[] }
}

export default function MultiAd({ slot = '1982393284', format = 'auto' }: { slot?: string; format?: string }) {
  const pushed = useRef(false)

  useEffect(() => {
    if (pushed.current) return
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({})
      pushed.current = true
    } catch {}
  }, [])

  return (
    <div className="my-6 flex justify-center">
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client="ca-pub-6549371812887411" data-ad-slot={slot} data-ad-format={format} data-full-width-responsive="true" />
    </div>
  )
}
