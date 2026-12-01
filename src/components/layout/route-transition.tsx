"use client";

import { usePathname } from "next/navigation";

/**
 * Replays a short, calm fade whenever the route changes. Intentionally
 * opacity-only so sticky headers and the exam timer keep working.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="route-enter">
      {children}
    </div>
  );
}