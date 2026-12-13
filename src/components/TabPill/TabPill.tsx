import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./TabPill.css";

export interface TabPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children?: ReactNode;
}

export const TabPill = forwardRef<HTMLButtonElement, TabPillProps>(function TabPill(
  { active = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "soft-tab",
    active && "soft-tab--active",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="soft-tab" {...rest}>
      {children}
    </button>
  );
});

export interface TabPillGroupProps {
  tabs: { label: string; active?: boolean }[];
  onChange?: (index: number) => void;
  className?: string;
}

export function TabPillGroup({ tabs, onChange, className }: TabPillGroupProps) {
  return (
    <div className={`soft-tab-group ${className ?? ""}`.trim()} role="tablist">
      {tabs.map((tab, i) => (
        <TabPill
          key={tab.label}
          active={tab.active}
          role="tab"
          aria-selected={tab.active}
          onClick={() => onChange?.(i)}
        >
          {tab.label}
        </TabPill>
      ))}
    </div>
  );
}
