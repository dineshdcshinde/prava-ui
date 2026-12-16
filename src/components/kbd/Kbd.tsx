import type { HTMLAttributes } from "react";

export type KbdProps = HTMLAttributes<HTMLElement> & {
  /** Visual size of the key cap. */
  size?: "sm" | "md";
};

/**
 * Displays a keyboard key name styled as a physical key cap.
 * @example
 * ```tsx
 * import { Kbd } from '@pravalabs/ui/kbd';
 * <span><Kbd>⌘</Kbd> <Kbd>K</Kbd></span>
 * ```
 */
export function Kbd({ size = "md", className, children, ...props }: KbdProps) {
  return (
    <kbd
      {...props}
      className={["prava-kbd", className].filter(Boolean).join(" ")}
      data-size={size}
    >
      {children}
    </kbd>
  );
}
