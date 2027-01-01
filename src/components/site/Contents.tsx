'use client'
import { useEffect, useRef, useState } from 'react'

type Item = { id: string; text: string }

/** The article's contents. A list that stays beside the words on wide screens, a round button that opens it on phones and tablets. */
export function Contents({ items }: { items: Item[] }) {
  const [at, setAt] = useState('')
  const [past, setPast] = useState(false)
  const [ready, setReady] = useState(false)
  const side = useRef<HTMLElement>(null)
  const sheet = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    setReady(true)
    const heads = items.map((h) => document.getElementById(h.id)).filter((h) => h !== null)
    const body = document.querySelector('[data-read]')
    let frame = 0
    const look = () => {
      frame = 0
      const line = innerHeight * 0.3
      setAt(heads.filter((h) => h.getBoundingClientRect().top <= line).pop()?.id ?? '')
      setPast(Boolean(body && body.getBoundingClientRect().bottom < innerHeight * 0.85))
    }
    const soon = () => { frame ||= requestAnimationFrame(look) }
    look()
    addEventListener('scroll', soon, { passive: true })
    addEventListener('resize', soon)
    // Past phone and tablet widths the list is already on the page, so the panel closes itself.
    const wide = matchMedia('(min-width:961px)')
    const shut = () => { if (wide.matches) sheet.current?.close() }
    wide.addEventListener('change', shut)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', soon); removeEventListener('resize', soon); wide.removeEventListener('change', shut) }
  }, [items])

  // A long list scrolls inside itself, so the lit line is never out of sight.
  useEffect(() => {
    const box = side.current
    const link = box?.querySelector<HTMLElement>('[aria-current]')
    if (!box || !link || box.scrollHeight <= box.clientHeight) return
    const [b, l] = [box.getBoundingClientRect(), link.getBoundingClientRect()]
    if (l.top < b.top + 40 || l.bottom > b.bottom - 40) box.scrollTop += l.top - b.top - b.height / 2
  }, [at])

  const list = (
    <ol>{items.map((h) => <li key={h.id}><a href={`#${h.id}`} className="tc" aria-current={at === h.id ? 'location' : undefined} onClick={() => sheet.current?.close()}>{h.text}</a></li>)}</ol>
  )
  return (<>
    <nav ref={side} aria-label="Table of contents" className="toc"><p className="cat y">Table of contents</p>{list}</nav>
    <button type="button" className="tcb" aria-label="Open table of contents" aria-haspopup="dialog" hidden={!ready || past} onClick={() => sheet.current?.showModal()}>
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
    </button>
    <dialog ref={sheet} className="tcs" aria-label="Table of contents" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className="tcp">
        <div className="tch"><p className="d">Table of contents</p>
          <button type="button" aria-label="Close table of contents" onClick={() => sheet.current?.close()}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>
        {list}
      </div>
    </dialog>
  </>)
}
