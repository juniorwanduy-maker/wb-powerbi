import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium text-sm transition-all duration-500 ease-soft active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:transition-transform [&_svg]:duration-500 [&_svg]:ease-soft hover:[&_svg]:translate-x-1",
  {
    variants: {
      variant: {
        primary: "bg-brand text-bg hover:-translate-y-0.5 hover:bg-[hsl(76_100%_66%)] hover:shadow-[0_12px_36px_-8px_hsl(var(--brand)/0.6)]",
        outline: "border border-line bg-surface/60 text-fg hover:-translate-y-0.5 hover:border-brand hover:text-brand hover:shadow-[0_12px_36px_-16px_hsl(var(--brand)/0.4)]",
        ghost: "text-fg hover:text-brand",
      },
      size: { default: "h-11 px-6", lg: "h-12 px-7 text-[0.95rem]", sm: "h-9 px-4 text-xs" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
