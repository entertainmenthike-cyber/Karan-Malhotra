/** Which icon belongs to a link. The pictures are in public/a/icons/social.svg. */
const known: [RegExp, string][] = [
  [/(^|\.)linkedin\.com$/, 'linkedin'], [/(^|\.)instagram\.com$/, 'instagram'], [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
  [/(^|\.)(facebook\.com|fb\.com)$/, 'facebook'], [/(^|\.)(x\.com|twitter\.com)$/, 'x'], [/(^|\.)(wa\.me|whatsapp\.com)$/, 'whatsapp'],
  [/(^|\.)threads\.(net|com)$/, 'threads'], [/(^|\.)pinterest\.[a-z.]+$/, 'pinterest'], [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)github\.com$/, 'github'], [/(^|\.)(t\.me|telegram\.(me|org))$/, 'telegram'], [/(^|\.)snapchat\.com$/, 'snapchat'],
  [/(^|\.)medium\.com$/, 'medium'], [/(^|\.)reddit\.com$/, 'reddit'],
]
const iconFor = (url: string) => {
  try { const { hostname } = new URL(url); return known.find(([host]) => host.test(hostname))?.[1] } catch { return undefined }
}
export const Brand = ({ name, size = 24 }: { name: string; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><use href={`/a/icons/social.svg#${name}`} /></svg>
)

/** Round icons for the profiles set in the dashboard. A site without an icon here keeps its name. */
export function Socials({ items }: { items?: { id?: string | null; label: string; url: string }[] | null }) {
  if (!items?.length) return null
  return (
    <ul className="soc" aria-label="Social profiles">
      {items.map((s) => {
        const icon = iconFor(s.url)
        return <li key={s.id ?? s.url}><a href={s.url} rel="me noopener" data-ev="social" {...(icon ? { 'aria-label': s.label, title: s.label } : { className: 'wrd' })}>{icon ? <Brand name={icon} /> : s.label}</a></li>
      })}
    </ul>
  )
}
