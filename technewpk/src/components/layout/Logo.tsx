import { cn } from '@/lib/utils/cn'

interface LogoProps {
  className?: string
  variant?: 'default' | 'inverted'
  showIcon?: boolean
}

export function Logo({ className, variant = 'default', showIcon = true }: LogoProps) {
  const isDark = variant === 'inverted'
  
  const textMain = isDark ? 'text-white' : 'text-slate-900'
  const textSub = isDark ? 'text-gray-400' : 'text-gray-500'
  
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {showIcon && (
        <div className="flex items-center gap-[3px] select-none">
             {/* Abstract Tech Slashes - Representing Code/Speed/Forward Motion */}
             <div className={cn("w-[6px] h-5 transform -skew-x-12 rounded-[1px]", isDark ? "bg-gray-600" : "bg-gray-300")}></div>
             <div className={cn("w-[6px] h-7 transform -skew-x-12 rounded-[1px]", isDark ? "bg-gray-300" : "bg-gray-800")}></div>
             <div className="w-[6px] h-9 transform -skew-x-12 rounded-[1px] bg-brand-red shadow-sm shadow-red-500/20"></div>
        </div>
      )}
      
      <div className="flex flex-col justify-center leading-none">
        <h1 className={cn("font-black tracking-tighter text-2xl md:text-3xl", textMain)} style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          TechNews
        </h1>
        <div className="flex items-center gap-2">
           <span className={cn("text-[0.65rem] font-bold tracking-[0.35em] uppercase pl-[2px]", textSub)}>
             Pakistan
           </span>
           <span className="hidden md:inline-block w-1 h-1 rounded-full bg-brand-yellow"></span>
        </div>
      </div>
    </div>
  )
}
