import type { ButtonHTMLAttributes } from "react";
import { cn } from "cn";

const variantClasses = {
  default: "bg-primary text-white hover:opacity-90",
  outline:
    "border border-border bg-surface text-foreground hover:bg-background",
  ghost: "bg-transparent text-foreground hover:bg-surface",
  destructive: "bg-destructive text-white hover:opacity-90",
} as const;

const sizeClasses = {
  sm: "h-8 px-3 text-sm",
  default: "h-9 px-3 text-sm",
  lg: "h-10 px-3 text-base",
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
