import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#D7E2EE] bg-[#F1F6FA] text-[#315E8A]",
        secondary: "border-[#E5EAF0] bg-[#F8FAFC] text-[#64748B]",
        warm: "border-[#E5E3DA] bg-[#F7F7F4] text-[#475569]",
        accent: "border-[#D4E4E2] bg-[#F0F7F6] text-[#3F6B67]",
        success: "border-[#CBE3D8] bg-[#EFF8F4] text-[#34765B]",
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
