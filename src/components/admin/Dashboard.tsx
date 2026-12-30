import type { ServerProps } from 'payload'

const when = (iso: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(iso))

export async function Dashboard({ payload, user }: ServerProps) {
  const admin = (user as { role?: string } | null)?.role === 'admin'
  const inbox = admin ? await payload.find({ collection: 'enquiries', limit: 5, sort: '-createdAt', depth: 0, user, overrideAccess: false, where: { status: { not_equals: 'spam' } } }) : null
  const fresh = admin ? await payload.count({ collection: 'enquiries', where: { status: { equals: 'new' } }, user, overrideAccess: false }) : null
  return (
    <section className="km-dash">
      <div className="km-quick">
        <a href="/admin/collections/posts/create">Write a blog post</a><a href="/admin/collections/press/create">Add a media article</a>
        <a href="/admin/collections/media">Pictures and files</a><a href="/admin/globals/home">Edit the home page</a><a href="/" target="_blank" rel="noopener">See the website</a>
      </div>
      {inbox && <div>
        <h2>{fresh?.totalDocs ? `${fresh.totalDocs} new ${fresh.totalDocs === 1 ? 'enquiry' : 'enquiries'}` : 'No new enquiries'}</h2>
        {inbox.docs.length > 0 ? <><ul className="km-inbox">{inbox.docs.map((e) => (
          <li key={e.id} className={e.status === 'new' ? 'new' : undefined}><a href={`/admin/collections/enquiries/${e.id}`}><strong>{e.name}</strong><span className="what">{e.message}</span><time dateTime={e.createdAt}>{when(e.createdAt)}</time></a></li>
        ))}</ul><p><a href="/admin/collections/enquiries">See all enquiries</a></p></> : <p>Messages from the contact form will show up here.</p>}
      </div>}
    </section>
  )
}
