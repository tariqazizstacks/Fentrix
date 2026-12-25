import type { ReactNode } from 'react'
import { site } from '@/config/site'
import { Seo } from '@/components/Seo'

export function LegalLayout({ title, path, description, children }: { title: string; path: string; description: string; children: ReactNode }) {
  return (
    <article className="container-x max-w-3xl pb-24 pt-36">
      <Seo title={`${title} | ${site.name}`} description={description} path={path} />
      <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-3 text-muted">Last updated: {site.legalUpdated}</p>
      <p className="mt-6 rounded-xl bg-ember/10 p-4 text-sm text-ember-soft">
        This is a general template provided with the website. Have it reviewed by a qualified legal professional and adapt it to your business and jurisdiction before relying on it.
      </p>
      <div className="mt-10 grid gap-8 text-muted [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-fg [&_a]:text-brand [&_a]:underline">{children}</div>
    </article>
  )
}
