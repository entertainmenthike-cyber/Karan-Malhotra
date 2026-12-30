import type { PostCard } from '@/components/site/interactive'
import type { Category, Post } from '@/payload-types'
import { doc } from './data'

export const postCard = (p: Post): PostCard => {
  const topic = doc<Category>(p.category)
  return { href: `/blog/${p.slug}/`, title: p.title, dek: p.dek, tag: topic?.title, topic: topic?.slug, pic: p.cover }
}
