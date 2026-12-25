import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}
      className="grid h-10 w-10 place-items-center rounded-full bg-surface text-fg transition hover:text-ember-soft hover:shadow-ember">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
