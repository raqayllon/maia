'use client'

interface CalendlyButtonProps {
  className?: string
  children: React.ReactNode
}

export default function CalendlyButton({ className, children }: CalendlyButtonProps) {
  const calendlyUrl =
    process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/maia/15min'

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    // Use Calendly popup widget if script is loaded
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      ;(window as any).Calendly.initPopupWidget({ url: calendlyUrl })
    } else {
      // Fallback: open in new tab
      window.open(calendlyUrl, '_blank', 'noopener noreferrer')
    }
  }

  return (
    <a href={calendlyUrl} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
