import { Github, Linkedin, Twitter } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Props { linkedin?: string; github?: string; x?: string; label: string; className?: string }

const base = 'grid h-9 w-9 place-items-center rounded-full bg-surface text-muted transition'

/**
 * Renders a link only when a URL has been supplied.
 * In development a muted placeholder is shown so you can see where links will appear.
 */
export function SocialLinks({ linkedin, github, x, label, className }: Props) {
  const items = [
    { url: linkedin, name: 'LinkedIn', Icon: Linkedin },
    { url: github, name: 'GitHub', Icon: Github },
    { url: x, name: 'X', Icon: Twitter },
  ].filter((i) => i.name !== 'X' || x !== undefined)

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {items.map(({ url, name, Icon }) =>
        url ? (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} on ${name}`}
            className={cn(base, 'hover:bg-ember hover:text-black hover:shadow-ember')}>
            <Icon size={17} />
          </a>
        ) : import.meta.env.DEV ? (
          <span key={name} title={`${name} URL not added yet`} aria-hidden className={cn(base, 'opacity-35')}>
            <Icon size={17} />
          </span>
        ) : null,
      )}
    </div>
  )
}
