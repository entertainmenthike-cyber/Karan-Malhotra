type Node = { type?: string; children?: Node[]; text?: string }
type Body = { root: { children: unknown[] } }
const words = (n: Node): string => n.text ?? (n.children ?? []).map(words).join('')
/** Splits a page at its headings. The words before the first heading have an empty name. */
const split = (nodes: Node[]) => nodes.reduce<[string, Node[]][]>((all, n) => {
  if (n.type === 'heading') all.push([words(n), [n]])
  else all[all.length - 1][1].push(n)
  return all
}, [['', []]])

/** Swaps the named parts of a page for new ones, old heading to new heading. Everything else stays as it is in the dashboard. */
export function swapSections<T extends Body>(now: T, next: Body, changed: Record<string, string>): T {
  const fresh = new Map(split(next.root.children as Node[]))
  const children = split(now.root.children as Node[]).flatMap(([name, nodes]) => (name in changed && fresh.get(changed[name])) || nodes)
  return { ...now, root: { ...now.root, children } }
}
