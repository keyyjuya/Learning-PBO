import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5A6B] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#2E5A6B] text-white hover:bg-[#244B59] shadow-xs",
        secondary:
          "bg-[#FFFCF4] text-[#24343C] border border-[#E6DDCA] hover:bg-[#F4EEDF] hover:border-[#CBBFA8]",
        accent: "bg-[#5C7F6D] text-white hover:bg-[#4A6E5E] shadow-xs",
        ghost: "bg-transparent text-[#24343C] hover:bg-[#F4EEDF]",
        destructive: "bg-[#B64A4A] text-white hover:bg-[#9C3B3B] shadow-xs",
        outline: "border border-[#E6DDCA] bg-transparent text-[#24343C] hover:bg-[#F4EEDF]",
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
