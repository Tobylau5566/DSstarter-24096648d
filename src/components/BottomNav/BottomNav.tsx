import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./BottomNav.css";

export interface BottomNavItem {
  label: string;
  icon: ReactNode;
  active?: boolean;
  badge?: number;
}

export interface BottomNavProps extends HTMLAttributes<HTMLElement> {
  items: BottomNavItem[];
  onChange?: (index: number) => void;
}

export const BottomNav = forwardRef<HTMLElement, BottomNavProps>(function BottomNav(
  { items, onChange, className, ...rest },
  ref,
) {
  const classes = ["soft-bottomnav", className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="soft-bottomnav" {...rest}>
      {items.map((item, i) => (
        <button
          key={item.label}
          type="button"
          className={`soft-bottomnav__item ${item.active ? "soft-bottomnav__item--active" : ""}`}
          onClick={() => onChange?.(i)}
          aria-label={item.label}
          aria-current={item.active ? "page" : undefined}
        >
          <span className="soft-bottomnav__icon">{item.icon}</span>
          <span className="soft-bottomnav__label">{item.label}</span>
          {item.badge !== undefined && item.badge > 0 && (
            <span className="soft-bottomnav__badge">{item.badge}</span>
          )}
        </button>
      ))}
    </nav>
  );
});
