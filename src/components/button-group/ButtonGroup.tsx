import type { HTMLAttributes, ReactNode } from "react";

export type ButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  /** Stack buttons vertically instead of horizontally. */
  orientation?: "horizontal" | "vertical";
  children?: ReactNode;
};

/**
 * Joins adjacent Button children into a single visual unit.
 * Children keep their own state; ButtonGroup only handles layout.
 * @example
 * ```tsx
 * import { ButtonGroup } from '@pravalabs/ui/button-group';
 * <ButtonGroup aria-label="View">
 *   <Button variant="outline" aria-pressed={view === "list"}>List</Button>
 *   <Button variant="outline" aria-pressed={view === "grid"}>Grid</Button>
 * </ButtonGroup>
 * ```
 */
export function ButtonGroup({
  orientation = "horizontal",
  className,
  children,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      {...props}
      role="group"
      className={["prava-button-group", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
    >
      {children}
    </div>
  );
}
