import { Link } from 'react-router-dom'

/**
 * Brand mark: a stylized "D" formed by a stack-of-cells motif (alluding to
 * arrays / data structures). Color comes from `currentColor`, so the parent's
 * text color drives it — works in both light and dark themes.
 */
export function LogoMark({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="4" width="14" height="4" rx="1" />
      <rect x="3" y="10" width="18" height="4" rx="1" />
      <rect x="3" y="16" width="14" height="4" rx="1" />
    </svg>
  )
}

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-accent hover:text-accent-muted transition-colors"
      aria-label="DSA Course — home"
    >
      <LogoMark />
      <span className="font-semibold tracking-tight text-[15px]">algo.suchith</span>
    </Link>
  )
}
