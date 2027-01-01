import { getGlobal } from '@/lib/data'
import { Lamps, Mail } from './bits'
import { EnquiryForm } from './EnquiryForm'

/** The alert address is for the server only, so it is taken off before settings reach the browser. */
export async function formSettings() {
  const { notify: _private, ...rest } = await getGlobal('form-settings')
  return rest
}

export async function ContactBoard({ page, title }: { page: string; title?: string | null }) {
  const [s, site] = await Promise.all([formSettings(), getGlobal('site')])
  return (
    <section id="contact" className="ctc"><div className="wr rel"><div className="cb on lit" data-in="board"><Lamps at={[14, 50, 86]} />
      <div className="ch"><h2 className="d kb chh">{title || s.boardTitle}</h2></div>
      <div className="cf"><EnquiryForm s={s} id="h" page={page} /><p className="sm kb orm">{s.boardEmailLead} <Mail site={site} />.</p></div>
    </div></div><img src="/a/art/row.svg" alt="" className="rw" data-in="crowd" loading="lazy" width="1440" height="300" /></section>
  )
}
