import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientBorder?: boolean;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8"
};

export const Card = ({
  className,
  gradientBorder,
  padding = "md",
  children,
  ...props
}: CardProps) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 via-white/[0.02] to-white/[0.01] glassmorphism",
        gradientBorder && "before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:border before:border-cyan-500/40 before:opacity-90",
        paddingMap[padding],
        className
      )}
      {...props}
    >
      {children}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.03] to-[#00d4ff11]" />
    </div>
  );
};
