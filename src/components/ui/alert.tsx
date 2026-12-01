import * as React from "react";
import { cn } from "@/lib/utils";

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "info" | "success" | "warning" | "error";
}

export function Alert({ className, variant = "info", ...props }: AlertProps) {
  const styles = {
    info: "border-[#D8D0BE] bg-[#F4EEDF] text-[#24343C]",
    success: "border-[#CBE3D8] bg-[#EFF8F4] text-[#24343C]",
    warning: "border-[#ECD9C4] bg-[#FDF7F0] text-[#24343C]",
    error: "border-[#EED2D2] bg-[#FDF3F3] text-[#24343C]",
  }[variant];

  return (
    <div
      role="status"
      className={cn("rounded-lg border px-4 py-3 text-sm", styles, className)}
      {...props}
    />
  );
}
