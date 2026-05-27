import { cn } from "@/lib/utils"

interface BentoCardProps {
  children: React.ReactNode
  className?: string
  padding?: boolean
}

export function BentoCard({
  children,
  className,
  padding = true,
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-amber-100/40 bg-white/90 backdrop-blur-sm",
        "shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
        padding && "p-5",
        className
      )}
    >
      {children}
    </div>
  )
}
