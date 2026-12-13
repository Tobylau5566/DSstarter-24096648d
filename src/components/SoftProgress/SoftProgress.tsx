import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./SoftProgress.css";

export type SoftProgressTone = "sage" | "peach" | "blue" | "coral";

export interface SoftProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number; // 0–100
  tone?: SoftProgressTone;
  label?: string;
  showLabel?: boolean;
}

export const SoftProgress = forwardRef<HTMLDivElement, SoftProgressProps>(function SoftProgress(
  { value, tone = "sage", label, showLabel = true, className, style, ...rest },
  ref,
) {
  const clamped = Math.max(0, Math.min(100, value));

  const classes = [
    "soft-progress",
    `soft-progress--${tone}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} style={style} data-testid="soft-progress" {...rest}>
      {showLabel && label && (
        <div className="soft-progress__header">
          <span className="soft-progress__label">{label}</span>
          <span className="soft-progress__value">{clamped}%</span>
        </div>
      )}
      <div className="soft-progress__track">
        <div
          className="soft-progress__fill"
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
});
