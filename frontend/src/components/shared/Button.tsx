import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-60";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#0066ff] via-[#00b7ff] to-[#00d4ff] text-white shadow-[0_0_20px_rgba(0,212,255,0.35)] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,212,255,0.55)]",
  secondary:
    "border border-cyan-400/70 text-cyan-100 bg-[#050d18]/60 hover:bg-[#0a1628]/80",
  ghost:
    "text-cyan-100 bg-transparent hover:bg-white/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "text-sm px-4 py-1.5",
  md: "text-sm px-6 py-2",
  lg: "text-base px-8 py-3",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, children, variant = "primary", size = "md", loading, fullWidth, disabled, ...props },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          loading && "cursor-wait",
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        <span className={cn("flex items-center gap-2", loading && "opacity-80")}>{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
