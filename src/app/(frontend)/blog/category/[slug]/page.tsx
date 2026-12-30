import { notFound } from 'next/navigation'
import { BlogIndex } from '@/components/site/BlogIndex'
import { getCategories } from '@/lib/data'
import { forward } from '@/lib/forward'
import { metadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getCategories()).map(({ slug }) => ({ slug }))
const find = async (slug: string) => (await getCategories()).find((c) => c.slug === slug)

export async function generateMetadata({ params }: Props) {
  const c = await find((await params).slug)
  return c ? metadata({ path: `/blog/category/${c.slug}/`, title: c.title, description: c.description, seo: c.meta }) : {}
}
export default async function Topic({ params }: Props) {
  const { slug } = await params
  const topic = await find(slug)
  if (!topic) { await forward(`/blog/category/${slug}/`); notFound() }
  return <BlogIndex topic={topic} />
}
