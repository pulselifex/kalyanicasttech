import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Link for content-driven paths that are known to exist as route files. */
export function SiteLink({
  to,
  className,
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link to={to as "/"} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
