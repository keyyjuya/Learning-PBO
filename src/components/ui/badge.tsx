import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#D8D0BE] bg-[#E9EFE8] text-[#2E5A6B]",
        secondary: "border-[#E6DDCA] bg-[#F4EEDF] text-[#6D6656]",
        warm: "border-[#E5E3DA] bg-[#EFE7D5] text-[#4A5560]",
        accent: "border-[#D5DCCF] bg-[#EAF0E9] text-[#4A6E5E]",
        success: "border-[#CBE3D8] bg-[#EFF8F4] text-[#3F7A5E]",
        warning: "border-[#ECD9C4] bg-[#FDF7F0] text-[#A66A2C]",
        error: "border-[#EED2D2] bg-[#FDF3F3] text-[#B64A4A]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
