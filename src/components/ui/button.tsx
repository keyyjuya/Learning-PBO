import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315E8A] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#315E8A] text-white hover:bg-[#274D73] shadow-xs",
        secondary:
          "bg-white text-[#17212B] border border-[#E5EAF0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]",
        accent: "bg-[#4F827D] text-white hover:bg-[#3F6B67] shadow-xs",
        ghost: "bg-transparent text-[#17212B] hover:bg-[#F8FAFC]",
        destructive: "bg-[#B64A4A] text-white hover:bg-[#9C3B3B] shadow-xs",
        outline: "border border-[#E5EAF0] bg-transparent text-[#17212B] hover:bg-[#F8FAFC]",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-5 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
