function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', content)
}

export function applySeo(opts: { title: string; description: string; url: string; noindex?: boolean }) {
  document.title = opts.title
  setMeta('name', 'description', opts.description)
  setMeta('property', 'og:title', opts.title)
  setMeta('property', 'og:description', opts.description)
  setMeta('property', 'og:url', opts.url)
  setMeta('name', 'twitter:title', opts.title)
  setMeta('name', 'twitter:description', opts.description)
  setMeta('name', 'robots', opts.noindex ? 'noindex, nofollow' : 'index, follow')
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
  link.href = opts.url
}
