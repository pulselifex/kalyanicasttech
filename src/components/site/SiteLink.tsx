import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

/** Link for content-driven paths that are known to exist as route files. */
export function SiteLink({
  to,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "to"> & { to: string }) {
  return (
    <Link to={to as "/"} {...props}>
      {children}
    </Link>
  );
}
