import { twMerge } from 'tailwind-merge'

export function Button({ className = '', variant = 'default', size = 'default', asChild = false, ...props }) {
  const Comp = asChild ? 'a' : 'button'
  const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors ' +
               'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    default: 'bg-black text-white hover:bg-black/90',
    secondary: 'bg-zinc-100 hover:bg-zinc-200',
    outline: 'border border-zinc-300 hover:bg-zinc-50',
    ghost: 'hover:bg-zinc-100'
  }
  const sizes = {
    default: 'h-9 px-4 py-2',
    sm: 'h-8 px-3',
    icon: 'h-9 w-9'
  }
  return <Comp className={twMerge(base, variants[variant], sizes[size], className)} {...props} />
}
