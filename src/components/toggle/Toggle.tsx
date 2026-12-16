import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useControllable } from "../../internal/useControllable";

export type ToggleProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-pressed"
> & {
  /** Current pressed state (controlled). */
  pressed?: boolean;
  /** Initial pressed state (uncontrolled). */
  defaultPressed?: boolean;
  /** Called when pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Visual style. */
  variant?: "outline" | "ghost";
  /** Size. */
  size?: "sm" | "md" | "lg";
  /** Required for icon-only toggles. */
  "aria-label"?: string;
  children?: ReactNode;
};

/**
 * A two-state button with an accessible pressed state.
 * @example
 * ```tsx
 * import { Toggle } from '@pravalabs/ui/toggle';
 * <Toggle aria-label="Bold" onPressedChange={setBold}><BoldIcon /></Toggle>
 * ```
 */
export function Toggle({
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  variant = "ghost",
  size = "md",
  className,
  children,
  onClick,
  disabled,
  ...props
}: ToggleProps) {
  const [pressed, setPressed] = useControllable(
    pressedProp,
    defaultPressed,
    onPressedChange,
  );

  return (
    <button
      {...props}
      type="button"
      disabled={disabled}
      aria-pressed={pressed}
      data-pressed={pressed ? "" : undefined}
      data-variant={variant}
      data-size={size}
      className={["prava-toggle", className].filter(Boolean).join(" ")}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        setPressed(!pressed);
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
