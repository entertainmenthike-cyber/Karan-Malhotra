import '@/styles/pages/not-found.css'
import { Go, Picture } from '@/components/site/bits'
import { getGlobal } from '@/lib/data'

export default async function NotFound() {
  const page = await getGlobal('not-found-page')
  return (
    <section className="lost" data-torch="" aria-label="Page not found"><Picture pic={page.image} className="im" plain style={{ objectPosition: '60% 100%' }} sizes="100vw" /><div className="dark0" aria-hidden="true" />
      <div className="wr nfw"><h1 className="h1" data-load="title" data-wait="180">{page.title}</h1><p className="p lead">{page.text}</p><div className="ob mt30"><Go link={page.primary} /><Go link={page.secondary} className="lk h" /></div></div></section>
  )
}
