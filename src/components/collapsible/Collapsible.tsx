import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
} from "react";
import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import { cloneTrigger } from "../../internal/overlay";
import { useControllable } from "../../internal/useControllable";

type CollapsibleContextValue = {
  open: boolean;
  contentId: string;
  triggerId: string;
  disabled?: boolean;
  toggle: () => void;
};

const CollapsibleContext = createContext<CollapsibleContextValue>({
  open: false,
  contentId: "",
  triggerId: "",
  toggle: () => {},
});

export type CollapsibleProps = HTMLAttributes<HTMLDivElement> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
};

export type CollapsibleTriggerProps = {
  /** Replace the trigger's root element with the child (like Radix asChild). */
  asChild?: boolean;
  children: ReactElement;
};

export type CollapsibleContentProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export function CollapsibleTrigger({ asChild, children }: CollapsibleTriggerProps) {
  const { open, contentId, triggerId, disabled, toggle } =
    useContext(CollapsibleContext);

  const extra = {
    id: triggerId,
    "aria-expanded": open,
    "aria-controls": contentId,
    disabled,
    onClick: toggle,
  };

  if (asChild && isValidElement(children)) {
    return cloneTrigger(children as ReactElement, extra);
  }
  if (isValidElement(children)) {
    return cloneElement(children as ReactElement, extra);
  }
  return null;
}

export function CollapsibleContent({
  className,
  children,
  ...props
}: CollapsibleContentProps) {
  const { open, contentId, triggerId } = useContext(CollapsibleContext);

  return (
    <div
      {...props}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      className={["prava-collapsible__content", className]
        .filter(Boolean)
        .join(" ")}
      data-open={open ? "" : undefined}
    >
      <div className="prava-collapsible__inner">{children}</div>
    </div>
  );
}

/**
 * A simple show/hide region. The trigger controls visibility of content.
 * @example
 * ```tsx
 * import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@pravalabs/ui/collapsible';
 * <Collapsible>
 *   <CollapsibleTrigger asChild><Button>Show more</Button></CollapsibleTrigger>
 *   <CollapsibleContent>Hidden content</CollapsibleContent>
 * </Collapsible>
 * ```
 */
export function Collapsible({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  disabled,
  className,
  children,
  ...props
}: CollapsibleProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const baseId = useId();
  const contentId = `${baseId}-content`;
  const triggerId = `${baseId}-trigger`;

  return (
    <CollapsibleContext.Provider
      value={{ open, contentId, triggerId, disabled, toggle: () => setOpen(!open) }}
    >
      <div
        {...props}
        className={["prava-collapsible", className].filter(Boolean).join(" ")}
        data-open={open ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}
