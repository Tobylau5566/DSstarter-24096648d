import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./SoftCard.css";

export type SoftCardVariant = "default" | "elevated" | "outlined" | "glass";

export interface SoftCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SoftCardVariant;
  children?: ReactNode;
}

export const SoftCard = forwardRef<HTMLDivElement, SoftCardProps>(function SoftCard(
  { variant = "default", className, children, ...rest },
  ref,
) {
  const classes = [
    "soft-card",
    `soft-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="soft-card" {...rest}>
      {children}
    </div>
  );
});
