import { BlogIndex } from '@/components/site/BlogIndex'
import { getGlobal } from '@/lib/data'
import { metadata } from '@/lib/seo'

export async function generateMetadata() {
  const page = await getGlobal('blog-page')
  return metadata({ path: '/blog/', title: page.title, description: page.text, seo: page.meta })
}
export default function Blog() { return <BlogIndex /> }
