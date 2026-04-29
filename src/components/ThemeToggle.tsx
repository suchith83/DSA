import { useTheme } from '@/lib/theme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const label = theme === 'dark' ? 'Light mode' : 'Dark mode'
  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="rounded-md border border-border px-2.5 py-1.5 text-sm hover:bg-bg-subtle transition"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
