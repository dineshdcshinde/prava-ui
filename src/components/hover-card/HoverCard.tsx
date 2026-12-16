import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import {
  cloneTrigger,
  useFloating,
  usePresence,
} from "../../internal/overlay";
import type { FloatingPlacement } from "../../internal/overlay";

export type HoverCardProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  /** The element that shows the card on hover. */
  trigger: ReactElement;
  /** Delay before the card opens (ms). */
  openDelay?: number;
  /** Delay before the card closes (ms). */
  closeDelay?: number;
  /** Preferred placement. */
  placement?: FloatingPlacement;
  children?: ReactNode;
};

/**
 * A floating card shown when the user hovers over or focuses a trigger.
 * Not shown on touch — use Popover for touch targets.
 * @example
 * ```tsx
 * import { HoverCard } from '@pravalabs/ui/hover-card';
 * <HoverCard trigger={<a href="/user/dinesh">@dinesh</a>}>
 *   <strong>Dinesh Shinde</strong>
 * </HoverCard>
 * ```
 */
export function HoverCard({
  trigger,
  openDelay = 300,
  closeDelay = 200,
  placement = "bottom",
  className,
  children,
  id: idProp,
  ...props
}: HoverCardProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const mounted = usePresence(open, popup);

  useFloating(open, root, popup, placement, "start");

  const scheduleOpen = useCallback(() => {
    clearTimeout(closeTimer.current);
    openTimer.current = setTimeout(() => setOpen(true), openDelay);
  }, [openDelay]);

  const scheduleClose = useCallback(() => {
    clearTimeout(openTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), closeDelay);
  }, [closeDelay]);

  useEffect(() => () => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
  }, []);

  const triggerEl = cloneTrigger(trigger, {
    "aria-haspopup": "dialog",
    "aria-expanded": open,
    "aria-controls": id,
    onMouseEnter: scheduleOpen,
    onMouseLeave: scheduleClose,
    onFocus: scheduleOpen,
    onBlur: scheduleClose,
  });

  return (
    <span ref={root} className="prava-floating-root">
      {triggerEl}
      <div
        role="dialog"
        tabIndex={-1}
        {...props}
        ref={popup}
        id={id}
        popover="manual"
        className={["prava-floating prava-hover-card", className]
          .filter(Boolean)
          .join(" ")}
        data-open={open ? "" : undefined}
        onMouseEnter={() => clearTimeout(closeTimer.current)}
        onMouseLeave={scheduleClose}
      >
        {mounted && children}
      </div>
    </span>
  );
}
