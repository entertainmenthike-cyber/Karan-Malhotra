import '@/styles/pages/home.css'
import type { Post } from '@/payload-types'
import { BlogCard, Go, H2, JsonLd, Picture, Results } from '@/components/site/bits'
import { ContactBoard } from '@/components/site/ContactBoard'
import { GazeSwitch, Offers, Signs } from '@/components/site/interactive'
import { postCard } from '@/lib/cards'
import { doc, getAll, getGlobal } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'
import { absolute } from '@/lib/url'

export async function generateMetadata() {
  const [home, site] = await Promise.all([getGlobal('home'), getGlobal('site')])
  return metadata({ path: '/', title: site.name, description: home.hero.text, seo: home.meta, share: 'home' })
}

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
/** A piece of the street. Only the screen size that shows it downloads it. */
const Layer = ({ art, phone, first, className = '', ...rest }: { art: string; phone?: boolean; first?: boolean; className?: string } & Record<`data-${string}`, string>) => (
  <picture><source media={phone ? '(max-width: 760px)' : '(min-width: 761px)'} srcSet={`/a/art/${art}.svg`} /><img src={BLANK} alt="" className={`ly ${phone ? 'ph' : 'wd'} ${className}`} width={phone ? 390 : 1440} height={phone ? 772 : 800} fetchPriority={first ? 'high' : undefined} {...rest} /></picture>
)

export default async function HomePage() {
  const [home, site, offers, posts] = await Promise.all([getGlobal('home'), getGlobal('site'), getGlobal('capabilities'), getAll('posts')])
  const { hero, feature } = home
  const chosen = (home.blogPosts ?? []).map((p) => doc<Post>(p)).filter((p): p is Post => p !== null && posts.some((x) => x.id === p.id))
  const [first, ...others] = (chosen.length ? chosen : posts).slice(0, 3).map(postCard)
  return (<>
    <link rel="canonical" href={absolute('/')} />
    <JsonLd data={graph(site, { path: '/', ...describe({ title: site.name, description: hero.text, seo: home.meta }, site) })} />
    <section className="hero" aria-label="Introduction">
      <Layer art="h_back" first data-depth="-6" /><Layer art="h_train" data-drive="38%" data-ms="3400" data-wait="500" /><Layer art="h_phone" phone first />
      <div className="pv"><div className="bd on" data-lit="">
        {[12, 34, 88].map((l) => <span key={l} className="hl0" style={{ left: `${l}%` }} aria-hidden="true" />)}
        <img src="/a/art/director.svg" alt={hero.pictureAlt ?? ''} className="di" data-peek="" width="104" height="190" />
        <h1 className="d kb" style={{ '--k': 1 } as React.CSSProperties} data-load="title" data-wait="420">{hero.title}</h1>
        <div className="sd"><p className="kb">{hero.text}</p><div className="hb0"><Go link={hero.primary} className="b dark" /><Go link={hero.secondary} className="lk kb" /></div></div>
      </div></div>
      <Layer art="h_front" /><Layer art="h_carw" data-drive="-46%" data-ms="2600" data-wait="250" /><Layer art="h_cary" data-drive="42%" data-ms="2300" data-wait="650" />
      <Layer art="h_crowd" data-depth="22" /><Layer art="h_phonecrowd" phone data-load="up" data-wait="700" />
      {hero.showSwitch && <><Layer art="gaze" className="gz" />
        <span className="wd gzt" aria-hidden="true"><span className="hc c1">{hero.lookOne}</span><span className="hc c2">{hero.lookTwo}</span></span>
        <GazeSwitch labels={[hero.sceneLabel || 'The scene', hero.lookLabel || 'Where they look']} /></>}
      <span className="bm" data-beam="" aria-hidden="true" />
    </section>
    <section className="rs"><img src="/a/art/dusk.svg" alt="" width="1440" height="360" className="dsk" loading="lazy" /><div className="wr rel">
      <H2 className="h" s="clamp(42px,6.05vw,88px)">{home.claim}</H2>{home.claimText && <div className="iv"><p className="p lead" data-in="up" data-i="2">{home.claimText}</p></div>}
      <Results items={home.results} /></div></section>
    {Boolean(home.signs?.length) && <Signs signs={home.signs!} title={home.signsTitle} link={home.signsLink} />}
    {feature?.title && <section className="cs bb"><div className="ci" data-in="lights"><Picture pic={feature.image} className="tall" par=".9" /></div>
      <div className="ct2"><H2>{feature.title}</H2><p className="p" data-in="up" data-i="1">{feature.text}</p>
        {feature.after && <div className="d mny">{feature.before && <span className="as">{feature.before}</span>} <span className="y" data-in="count" data-from={feature.from ?? undefined} suppressHydrationWarning>{feature.after}</span></div>}
        <div data-in="up" data-i="2"><Go link={feature.button} /></div></div></section>}
    {Boolean(offers.offers?.length) && <Offers title={home.offersTitle} offers={offers.offers!.map(({ id, title, short }) => ({ id, title, short }))} />}
    {first && <section className="gg sp"><div className="wr">
      <div className="bhd"><div><H2>{home.blogTitle}</H2><p className="p mt14">{home.blogText}</p></div><Go link={home.blogButton} /></div>
      <div className="hb"><BlogCard card={first} className="bg" motion={0} />{others.length > 0 && <div className="hs cr">{others.map((c, i) => <BlogCard key={c.href} card={c} motion={i + 1} />)}</div>}</div>
      <div className="oh"><Go link={home.blogButton} className="b full" /></div></div></section>}
    {home.labTitle && <section className="lb"><div className="ls" aria-hidden="true"><img src="/a/art/lab_sky.svg" alt="" width="1440" height="720" loading="lazy" /><img src="/a/art/record.svg" alt="" width="410" height="410" loading="lazy" className="rc" data-spin="" /><img src="/a/art/lab_front.svg" alt="" width="1440" height="720" loading="lazy" /></div>
      <div className="wr"><div className="lt"><H2>{home.labTitle}</H2><p className="p" data-in="up" data-i="1">{home.labText}</p><div data-in="up" data-i="2"><Go link={home.labLink} className="lk" ev="" /></div></div></div></section>}
    <ContactBoard page="/" />
  </>)
}
