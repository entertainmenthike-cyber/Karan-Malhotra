'use client'
import { useRowLabel } from '@payloadcms/ui'

/** Shows what a row holds instead of "Item 01". */
export function RowLabel({ field }: { field: string }) {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>()
  return <span>{String(data?.[field] || `Number ${(rowNumber ?? 0) + 1}`)}</span>
}
