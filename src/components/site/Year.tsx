'use client'
import { useSyncExternalStore } from 'react'

const never = () => () => {}
const now = () => Number(new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date()))
/** The current year in India. Saved pages carry the year they were made, and the browser corrects it at once if that has passed. */
export function Year({ made }: { made: number }) {
  return <>{useSyncExternalStore(never, now, () => made)}</>
}
