import { cn } from '@/lib/utils/cn'

interface LogoProps {
  className?: string
  variant?: 'default' | 'inverted'
  showIcon?: boolean
}

export function Logo({ className, variant = 'default', showIcon = true }: LogoProps) {
  const isDark = variant === 'inverted'
  
  // Text colors
  const titleColor = isDark ? 'text-white' : 'text-gray-900'
  const subtitleColor = 'text-brand-red'
  
  // Icon colors
  const iconBg = isDark ? 'bg-white' : 'bg-black' 
  const iconFg = isDark ? 'text-black' : 'text-white'

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      {showIcon && (
        <div className={cn(
          "relative flex items-center justify-center w-10 h-10 rounded-lg shadow-sm border overflow-hidden shrink-0 transition-colors",
          iconBg,
          iconFg,
          isDark ? "border-transparent" : "border-gray-200"
        )}>
           {/* Modern 'T' Monogram with abstract circuit lines */}
           <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 z-10">
              <path d="M5 6a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1h-5v10a1 1 0 01-1 1h-2a1 1 0 01-1-1V9H6a1 1 0 01-1-1V6z" />
           </svg>
           
           {/* Circuit Dot (The red dot) */}
           <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full z-20"></div>
           
           {/* Subtle texture/shine */}
           <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10 pointer-events-none"></div>
        </div>
      )}
      
      <div className="flex flex-col justify-center -space-y-1">
        <span className={cn("font-black tracking-tight text-2xl md:text-3xl", titleColor)} style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          TechNews
        </span>
        <div className="flex items-center gap-1.5">
          <div className="h-px bg-brand-red w-3 md:w-4 rounded-full opacity-80"></div>
          <span className={cn("text-[0.65rem] font-bold uppercase tracking-[0.25em]", subtitleColor)}>
            Pakistan
          </span>
        </div>
      </div>
    </div>
  )
}
