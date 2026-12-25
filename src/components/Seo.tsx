import { useEffect } from 'react'
import { site } from '@/config/site'
import { applySeo } from '@/utils/seo'

export function Seo({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }) {
  useEffect(() => {
    applySeo({ title, description, url: `${site.url}${path}`, noindex })
  }, [title, description, path, noindex])
  return null
}
