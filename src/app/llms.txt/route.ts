import { getAll, getGlobal } from '@/lib/data'
import { absolute } from '@/lib/url'

export const dynamic = 'force-static'
export const revalidate = 1800
const row = (title: string, path: string, text?: string | null) => `- [${title}](${absolute(path)})${text ? `: ${text.replace(/\s+/g, ' ')}` : ''}`

export async function GET() {
  const [site, cap, projects, posts, press] = await Promise.all([getGlobal('site'), getGlobal('capabilities'), getAll('projects'), getAll('posts'), getAll('press')])
  const part = (title: string, rows: string[]) => (rows.length ? `\n## ${title}\n\n${rows.join('\n')}\n` : '')
  const pages: [string, string][] = [['Home', '/'], ['About', '/about/'], ['Capabilities', '/capabilities/'], ['Work', '/work/'], ['Blog', '/blog/'], ['Media', '/media/'], ['Lab', '/lab/'], ['Books', '/books/'], ['Contact', '/contact/']]
  return new Response(`# ${site.name}\n\n> ${site.about}\n\nEmail: ${site.email}\n${[
    part('Pages', pages.map(([title, path]) => row(title, path))),
    part('What he helps with', (cap.offers ?? []).map((o, i) => row(o.title, `/capabilities/#o${i}`, o.short))),
    part('Work', projects.filter((p) => p.hasStory).map((p) => row(p.title, `/work/${p.slug}/`, p.summary))),
    part('Writing', posts.map((p) => row(p.title, `/blog/${p.slug}/`, p.dek))),
    part('Media', press.filter((p) => p.opens === 'page').map((p) => row(p.title, `/media/${p.slug}/`, p.dek))),
  ].join('')}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
