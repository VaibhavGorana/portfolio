export function Card({ className='', ...props }) {
  return <div className={`rounded-xl border border-zinc-200 bg-white ${className}`} {...props} />
}
export function CardHeader({ className='', ...props }) {
  return <div className={`p-4 border-b border-zinc-200 ${className}`} {...props} />
}
export function CardTitle({ className='', ...props }) {
  return <h3 className={`font-semibold leading-none tracking-tight ${className}`} {...props} />
}
export function CardContent({ className='', ...props }) {
  return <div className={`p-4 ${className}`} {...props} />
}
