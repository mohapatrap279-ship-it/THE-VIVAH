import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "glass" | "gold";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    
    const variants = {
      default: "bg-vivah-ivory text-vivah-dark hover:bg-white/90 shadow-sm",
      outline: "border border-vivah-gold text-vivah-gold uppercase tracking-widest hover:bg-vivah-gold hover:text-black",
      ghost: "hover:bg-vivah-ivory/10 text-vivah-ivory uppercase tracking-widest",
      glass: "glassmorphism hover:bg-white/10 text-vivah-ivory",
      gold: "bg-vivah-gold text-black font-bold uppercase tracking-[0.2em] shadow-lg shadow-vivah-gold/20 hover:opacity-90",
    }
    
    const sizes = {
      default: "px-6 py-2.5 text-[11px]",
      sm: "px-6 py-2 text-[10px]",
      lg: "px-8 py-3 text-[11px]",
      icon: "h-11 w-11",
    }
    
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-vivah-gold disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
