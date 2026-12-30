'use client'
import { useFormFields } from '@payloadcms/ui'

export function ReplyButton() {
  const [email, name] = useFormFields(([f]) => [f.email?.value as string, f.name?.value as string])
  if (!email) return null
  return <p className="km-quick"><a href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Your message to Karan Malhotra')}&body=${encodeURIComponent(`Hi ${name},\n\n`)}`}>Reply by email</a></p>
}
