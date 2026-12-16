import { cloneElement, useCallback, useId, useRef, useState } from "react";
import type {
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactElement,
  ReactNode,
} from "react";
import { useOutsidePress, usePresence } from "../../internal/overlay";
import type {
  DropdownMenuAction,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../dropdown-menu";

export type {
  DropdownMenuAction as ContextMenuAction,
  DropdownMenuGroup as ContextMenuGroup,
  DropdownMenuSeparator as ContextMenuSeparator,
};
export type ContextMenuItemType = DropdownMenuItem;

export type ContextMenuProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /** The element that shows the menu on right-click. */
  trigger: ReactElement;
  /** Same items shape as DropdownMenu. */
  items: readonly ContextMenuItemType[];
};

function isSeparator(item: ContextMenuItemType): item is DropdownMenuSeparator {
  return "separator" in item;
}
function isGroup(item: ContextMenuItemType): item is DropdownMenuGroup {
  return "label" in item && "items" in item;
}

/**
 * A menu triggered by right-click (contextmenu) or long-press on touch.
 * @example
 * ```tsx
 * import { ContextMenu } from '@pravalabs/ui/context-menu';
 * <ContextMenu
 *   trigger={<div>Right-click me</div>}
 *   items={[{ label: "Copy", onSelect: copy }, { separator: true }, { label: "Delete", tone: "danger", onSelect: del }]}
 * />
 * ```
 */
export function ContextMenu({
  trigger,
  items,
  className,
  id: idProp,
  ...props
}: ContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const root = useRef<HTMLSpanElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const mounted = usePresence(open, popup);

  useOutsidePress(
    open,
    root,
    useCallback(() => setOpen(false), []),
  );

  const openAt = (x: number, y: number) => {
    setPos({ x, y });
    setOpen(true);
    requestAnimationFrame(() => {
      const first = popup.current?.querySelector<HTMLElement>('[role="menuitem"]');
      (first ?? popup.current)?.focus();
    });
  };

  const close = () => {
    setOpen(false);
    (root.current?.firstElementChild as HTMLElement | null)?.focus();
  };

  const onContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    openAt(e.clientX, e.clientY);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "touch") return;
    longPressTimer.current = setTimeout(() => openAt(e.clientX, e.clientY), 500);
  };
  const cancelLong = () => clearTimeout(longPressTimer.current);

  const onMenuKeyDown = (event: KeyboardEvent) => {
    const list = Array.from(
      popup.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    const index = list.indexOf(document.activeElement as HTMLElement);
    const focus = (next: number) =>
      list[(next + list.length) % list.length]?.focus();
    const keys: Record<string, () => void> = {
      ArrowDown: () => focus(index + 1),
      ArrowUp: () => focus(index < 0 ? -1 : index - 1),
      Home: () => focus(0),
      End: () => focus(-1),
      Escape: close,
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      event.stopPropagation();
      action();
    }
  };

  const renderAction = (item: DropdownMenuAction, key: string) => (
    <button
      key={key}
      role="menuitem"
      tabIndex={-1}
      className="prava-dropdown-menu__item"
      data-tone={item.tone === "danger" ? "danger" : undefined}
      aria-disabled={item.disabled || undefined}
      onClick={(e: MouseEvent) => {
        if (item.disabled) { e.preventDefault(); return; }
        close();
        item.onSelect?.();
      }}
    >
      {item.icon && (
        <span className="prava-dropdown-menu__item-icon" aria-hidden="true">
          {item.icon}
        </span>
      )}
      {item.label}
    </button>
  );

  const renderItems = (list: readonly ContextMenuItemType[]) =>
    list.map((item, i) => {
      if (isSeparator(item))
        return <div key={`sep-${i}`} role="separator" className="prava-dropdown-menu__separator" />;
      if (isGroup(item))
        return (
          <div key={`grp-${i}`} role="group" aria-label={typeof item.label === "string" ? item.label : undefined}>
            <div className="prava-dropdown-menu__group-label">{item.label}</div>
            {item.items.map((a, j) => renderAction(a, `grp-${i}-${j}`))}
          </div>
        );
      return renderAction(item, String(i));
    });

  return (
    <span
      ref={root}
      className="prava-floating-root"
      style={{ display: "contents" }}
    >
      {cloneElement(trigger as ReactElement<Record<string, unknown>>, {
        onContextMenu,
        onPointerDown,
        onPointerUp: cancelLong,
        onPointerCancel: cancelLong,
      })}
      <div
        role="menu"
        tabIndex={-1}
        {...props}
        ref={popup}
        id={id}
        popover="manual"
        className={["prava-floating prava-dropdown-menu", className]
          .filter(Boolean)
          .join(" ")}
        data-open={open ? "" : undefined}
        style={{ position: "fixed", insetInlineStart: pos.x, insetBlockStart: pos.y }}
        onKeyDown={onMenuKeyDown}
      >
        {mounted && renderItems(items)}
      </div>
    </span>
  );
}
