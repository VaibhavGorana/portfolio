export function Badge({ variant='secondary', className='', ...props }) {
  const base = 'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs'
  const map = {
    secondary: 'border-zinc-200 bg-zinc-100 text-zinc-900',
    outline: 'border-zinc-300 text-zinc-700'
  }
  return <span className={`${base} ${map[variant]||''} ${className}`} {...props} />
}
