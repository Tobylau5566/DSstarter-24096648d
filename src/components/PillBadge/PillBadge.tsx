import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./PillBadge.css";

export type PillBadgeTone = "sage" | "peach" | "blue" | "lavender" | "coral" | "neutral";

export interface PillBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: PillBadgeTone;
  dot?: boolean;
  children?: ReactNode;
}

export const PillBadge = forwardRef<HTMLSpanElement, PillBadgeProps>(function PillBadge(
  { tone = "sage", dot = false, className, children, ...rest },
  ref,
) {
  const classes = [
    "soft-pill",
    `soft-pill--${tone}`,
    dot && "soft-pill--dot",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span ref={ref} className={classes} data-testid="soft-pill-badge" {...rest}>
      {dot && <span className="soft-pill__dot" />}
      {children}
    </span>
  );
});
