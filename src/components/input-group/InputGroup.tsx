import type { HTMLAttributes, ReactNode } from "react";

export type InputGroupProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type InputGroupAddonProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

/**
 * An addon (prefix text, icon, or action button) inside an InputGroup.
 */
export function InputGroupAddon({
  className,
  children,
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      {...props}
      className={["prava-input-group__addon", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

/**
 * Visually joins an Input with prefix/suffix addons into one bordered control.
 * @example
 * ```tsx
 * import { InputGroup, InputGroupAddon } from '@pravalabs/ui/input-group';
 * <InputGroup>
 *   <InputGroupAddon>https://</InputGroupAddon>
 *   <Input label="Website" placeholder="example.com" />
 * </InputGroup>
 * ```
 */
export function InputGroup({ className, children, ...props }: InputGroupProps) {
  return (
    <div
      {...props}
      className={["prava-input-group", className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}
