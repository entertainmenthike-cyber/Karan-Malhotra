import '@/styles/pages/blog.css'
import type { Category } from '@/payload-types'
import { postCard } from '@/lib/cards'
import { doc, getAll, getCategories, getGlobal } from '@/lib/data'
import { describe, graph } from '@/lib/seo'
import { JsonLd, Picture, Stamp, Strip, Top } from './bits'
import { PostList } from './interactive'

export async function BlogIndex({ topic }: { topic?: Category }) {
  const [page, site, every, topics] = await Promise.all([getGlobal('blog-page'), getGlobal('site'), getAll('posts'), getCategories()])
  const posts = topic ? every.filter((p) => doc<Category>(p.category)?.id === topic.id) : every
  const cards = posts.map(postCard)
  const lead = topic ? undefined : cards[0]
  const path = topic ? `/blog/category/${topic.slug}/` : '/blog/'
  const text = topic ? describe({ title: topic.title, description: topic.description, seo: topic.meta }, site) : describe({ title: page.title, description: page.text, seo: page.meta }, site)
  const crumbs: [string, string][] = [['Blog', '/blog/'], ...(topic ? [[topic.title, path] as [string, string]] : [])]
  return (<>
    <JsonLd data={graph(site, { path, type: 'CollectionPage', crumbs, ...text })} />
    <Top page={topic ? { title: topic.title, text: topic.description, image: page.image } : page} className={topic ? '' : 'deep'} pos="85% 100%" />
    <section className="bb pbs"><div className="wr rel">
      {lead && <a href={lead.href} className="ft bc" data-load="up" data-wait="560"><span className="ovh"><Picture pic={lead.pic} first sizes="(max-width: 960px) 92vw, 760px" /></span><span className="fc"><span className="cat y">{lead.tag}</span><span className="bh d fh">{lead.title}</span><span className="p s19">{lead.dek}</span><Stamp date={lead.date} day={lead.day} read={lead.read} /></span></a>}
      <PostList posts={cards} current={topic?.slug} topics={topics.filter((t) => every.some((p) => doc<Category>(p.category)?.id === t.id)).map(({ slug, title }) => ({ slug, title }))}
        labels={{ all: page.allLabel || 'All', search: page.searchLabel || 'Search', emptyTitle: page.empty?.title ?? '', emptyText: page.empty?.text ?? '', emptyButton: page.empty?.button ?? 'Show all posts' }} />
    </div></section>
    <Strip title={page.strip?.title} link={page.strip?.button} />
  </>)
}
