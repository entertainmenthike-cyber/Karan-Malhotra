import '@/styles/pages/contact.css'
import { H2, JsonLd, Lamps, Mail } from '@/components/site/bits'
import { formSettings } from '@/components/site/ContactBoard'
import { EnquiryForm } from '@/components/site/EnquiryForm'
import { getGlobal } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'

export async function generateMetadata() {
  const page = await getGlobal('contact-page')
  return metadata({ path: '/contact/', title: page.title, description: page.text, seo: page.meta })
}

export default async function Contact() {
  const [page, site, form] = await Promise.all([getGlobal('contact-page'), getGlobal('site'), formSettings()])
  return (<>
    <JsonLd data={graph(site, { path: '/contact/', type: 'ContactPage', crumbs: [['Contact', '/contact/']], ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <section className="ctp"><span className="bm" data-beam="" aria-hidden="true" /><div className="wr rel"><div className="on cpn lit" data-load="board" data-wait="80"><Lamps at={[12, 50, 88]} />
      <div className="cpl"><h1 className="d kb cph">{page.title}</h1><p className="p kb w20">{page.text}</p><p className="s18 kb">{page.emailLead} <Mail site={site} /></p></div>
      <div><EnquiryForm s={form} id="c" page="/contact/" full /></div></div></div><img src="/a/art/row.svg" alt="" className="rw" data-load="crowd" data-wait="500" width="1440" height="300" /></section>
    {Boolean(page.steps?.length) && <section className="nn sp"><div className="wr"><H2 mb={44}>{page.stepsTitle}</H2><ol className="blf">
      {page.steps!.map((x, i) => <li key={x.id} className="col8" data-in="up" data-i={i}><h3 className="h3">{x.title}</h3><p className="p s18">{x.text}</p></li>)}</ol></div></section>}
  </>)
}
