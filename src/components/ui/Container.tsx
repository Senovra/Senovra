import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  as?: "div" | "section" | "header" | "footer" | "nav";
  className?: string;
  children: ReactNode;
  id?: string;
  "aria-labelledby"?: string;
}

/** Page-width wrapper with the site’s responsive gutters. */
export function Container({ as: Tag = "div", className, children, ...rest }: ContainerProps) {
  return (
    <Tag className={cn("container-wide", className)} {...rest}>
      {children}
    </Tag>
  );
}