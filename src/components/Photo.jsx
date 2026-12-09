// Shows a real photo when `src` is set; otherwise a tonal placeholder so the layout is reviewable.
export default function Photo({ src, alt, dark = false, eager = false, className = '', children }) {
  return (
    <div className={`group relative overflow-hidden ${dark ? 'bg-gradient-to-b from-[#4a4036] to-charcoal' : 'bg-gradient-to-br from-[#d9cdb8] to-bronze'} ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
      ) : (
        <div role="img" aria-label={`${alt} (photo placeholder)`} className="absolute inset-0 transition-transform duration-[1200ms] group-hover:scale-105">
          <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
            <path d="M0 500V340q200-150 400 0v160z" fill="#24231F" opacity=".16" />
            <rect x="130" y="210" width="140" height="290" rx="70" fill="#F8F6F1" opacity=".4" />
          </svg>
        </div>
      )}
      {children}
    </div>
  )
}
