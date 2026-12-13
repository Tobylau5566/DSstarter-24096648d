import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./SoftButton.css";

export type SoftButtonVariant = "primary" | "secondary" | "ghost" | "accent";
export type SoftButtonSize = "l" | "m" | "s";
export type SoftButtonShape = "pill" | "round" | "soft";

export interface SoftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SoftButtonVariant;
  size?: SoftButtonSize;
  shape?: SoftButtonShape;
  hasIcon?: boolean;
  children?: ReactNode;
}

export const SoftButton = forwardRef<HTMLButtonElement, SoftButtonProps>(function SoftButton(
  { variant = "primary", size = "m", shape = "pill", hasIcon = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "soft-btn",
    `soft-btn--${variant}`,
    `soft-btn--${size}`,
    `soft-btn--${shape}`,
    hasIcon && "soft-btn--hasicon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="soft-button" {...rest}>
      {children}
    </button>
  );
});
