function base(props) {
  return {
    viewBox: '0 0 24 24',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    ...props,
  }
}

export function MoonIcon({ filled = true, ...props }) {
  return (
    <svg {...base({ fill: filled ? 'currentColor' : 'none', stroke: filled ? 'none' : 'currentColor', ...props })}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export function HeartIcon({ filled = false, ...props }) {
  return (
    <svg {...base({ fill: filled ? 'currentColor' : 'none', ...props })}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export function BellIcon({ filled = false, ...props }) {
  return (
    <svg {...base({ fill: filled ? 'currentColor' : 'none', ...props })}>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <circle cx="11" cy="11" r="7.5" />
      <line x1="21" y1="21" x2="16" y2="16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export function ChevronLeftIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

export function TrashIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22 6 12 13 2 6" />
    </svg>
  )
}

export function LockIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

export function UserIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export function UserAvatarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="12" cy="8.2" r="3.7" />
      <path d="M4.5 20.2c0-4.1 3.4-6.8 7.5-6.8s7.5 2.7 7.5 6.8a0.9 0.9 0 0 1-0.9 0.9h-13.2a0.9 0.9 0 0 1-0.9-0.9z" />
    </svg>
  )
}

export function FilterIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <polygon points="4 4 20 4 14 12.5 14 19 10 21 10 12.5 4 4" />
    </svg>
  )
}

export function ChevronDownIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

export function GridIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </svg>
  )
}

export function TvIcon(props) {
  return (
    <svg {...base({ fill: 'none', ...props })}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
    </svg>
  )
}

export function StarIcon({ filled = false, ...props }) {
  return (
    <svg {...base({ fill: filled ? 'currentColor' : 'none', ...props })}>
      <path d="M12 2.5l2.9 6.26 6.6.63-5 4.6 1.45 6.51L12 17.1l-5.95 3.4L7.5 14l-5-4.6 6.6-.63L12 2.5z" />
    </svg>
  )
}
