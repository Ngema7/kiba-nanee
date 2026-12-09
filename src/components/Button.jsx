import { ArrowRight } from 'lucide-react'
const styles = {
  solid: 'bg-bronze text-white hover:bg-[#8c6c44]',
  outline: 'border border-current hover:bg-ivory hover:text-charcoal',
}
export default function Button({ href, variant = 'solid', arrow = false, children, external = false, className = '', ...rest }) {
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}
      className={`group inline-flex min-h-[48px] items-center justify-center gap-2 px-7 text-[.95rem] font-medium transition-colors duration-300 ${styles[variant]} ${className}`}>
      {children}
      {arrow && <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </a>
  )
}
