import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import type {
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { useOutsidePress, usePresence } from "../../internal/overlay";
import { usePravaConfig } from "../provider/PravaProvider";

type MenubarContextValue = {
  activeMenu: string | null;
  setActiveMenu: (id: string | null) => void;
  anyOpen: boolean;
};
const MenubarContext = createContext<MenubarContextValue>({
  activeMenu: null,
  setActiveMenu: () => {},
  anyOpen: false,
});

type MenuContextValue = { menuId: string; close: () => void };
const MenuContext = createContext<MenuContextValue>({ menuId: "", close: () => {} });

export type MenubarProps = HTMLAttributes<HTMLDivElement> & { children?: ReactNode };

export type MenubarMenuProps = { children?: ReactNode };

export type MenubarTriggerProps = HTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
};

export type MenubarContentProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type MenubarItemProps = HTMLAttributes<HTMLButtonElement> & {
  disabled?: boolean;
  onSelect?: () => void;
  children?: ReactNode;
};

export type MenubarSeparatorProps = HTMLAttributes<HTMLHRElement>;

export type MenubarShortcutProps = HTMLAttributes<HTMLSpanElement> & {
  children?: ReactNode;
};

export type MenubarCheckboxItemProps = HTMLAttributes<HTMLButtonElement> & {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
};

export function MenubarShortcut({ className, children, ...props }: MenubarShortcutProps) {
  return (
    <span
      {...props}
      className={["prava-menubar__shortcut", className].filter(Boolean).join(" ")}
    >
      {children}
    </span>
  );
}

export function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return (
    <hr
      {...props}
      role="separator"
      className={["prava-menubar__separator", className].filter(Boolean).join(" ")}
    />
  );
}

export function MenubarItem({
  disabled,
  onSelect,
  className,
  children,
  onClick,
  ...props
}: MenubarItemProps) {
  const { close } = useContext(MenuContext);
  return (
    <button
      {...props}
      type="button"
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      className={["prava-menubar__item", className].filter(Boolean).join(" ")}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        if (!disabled) {
          close();
          onSelect?.();
        }
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}

export function MenubarCheckboxItem({
  checked,
  onCheckedChange,
  disabled,
  className,
  children,
  ...props
}: MenubarCheckboxItemProps) {
  const { close } = useContext(MenuContext);
  return (
    <button
      {...props}
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={-1}
      disabled={disabled}
      className={["prava-menubar__item prava-menubar__checkbox-item", className]
        .filter(Boolean)
        .join(" ")}
      data-checked={checked ? "" : undefined}
      onClick={() => {
        if (!disabled) onCheckedChange?.(!checked);
      }}
    >
      <span className="prava-menubar__check-icon" aria-hidden="true">
        {checked && "✓"}
      </span>
      {children}
    </button>
  );
}

export function MenubarContent({
  className,
  children,
  id: idProp,
  ...props
}: MenubarContentProps) {
  const { menuId } = useContext(MenuContext);
  const { activeMenu } = useContext(MenubarContext);
  const open = activeMenu === menuId;
  const ref = useRef<HTMLDivElement>(null);
  const mounted = usePresence(open, ref);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      ref.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"],[role="menuitemcheckbox"]',
      ) ?? [],
    );
    const idx = items.indexOf(document.activeElement as HTMLElement);
    const focus = (n: number) => items[(n + items.length) % items.length]?.focus();
    if (e.key === "ArrowDown") { e.preventDefault(); focus(idx + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focus(idx < 0 ? -1 : idx - 1); }
    else if (e.key === "Home") { e.preventDefault(); focus(0); }
    else if (e.key === "End") { e.preventDefault(); focus(-1); }
  };

  return (
    <div
      {...props}
      ref={ref}
      role="menu"
      tabIndex={-1}
      className={["prava-menubar__content", className].filter(Boolean).join(" ")}
      data-open={open ? "" : undefined}
      onKeyDown={onKeyDown}
    >
      {mounted && children}
    </div>
  );
}

export function MenubarTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  ...props
}: MenubarTriggerProps) {
  const { menuId, close } = useContext(MenuContext);
  const { activeMenu, setActiveMenu, anyOpen } = useContext(MenubarContext);
  const open = activeMenu === menuId;

  const toggle = () => setActiveMenu(open ? null : menuId);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveMenu(menuId);
    } else if (e.key === "Escape") {
      close();
    }
    (onKeyDown as React.KeyboardEventHandler<HTMLButtonElement>)?.(e);
  };

  return (
    <button
      {...props}
      type="button"
      role="menuitem"
      aria-haspopup="menu"
      aria-expanded={open}
      tabIndex={0}
      className={["prava-menubar__trigger", className].filter(Boolean).join(" ")}
      data-open={open ? "" : undefined}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        toggle();
        (onClick as React.MouseEventHandler<HTMLButtonElement>)?.(e);
      }}
      onMouseEnter={() => { if (anyOpen) setActiveMenu(menuId); }}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  );
}

export function MenubarMenu({ children }: MenubarMenuProps) {
  const menuId = useId();
  const { setActiveMenu } = useContext(MenubarContext);
  const close = useCallback(() => setActiveMenu(null), [setActiveMenu]);
  return (
    <MenuContext.Provider value={{ menuId, close }}>
      <div className="prava-menubar__menu">{children}</div>
    </MenuContext.Provider>
  );
}

/**
 * A horizontal bar of menus, like a desktop application's File / Edit / View bar.
 * @example
 * ```tsx
 * import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from '@pravalabs/ui/menubar';
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarContent>
 *       <MenubarItem onSelect={() => {}}>New file</MenubarItem>
 *     </MenubarContent>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 */
export function Menubar({ className, children, ...props }: MenubarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { direction } = usePravaConfig();

  useOutsidePress(
    activeMenu !== null,
    ref,
    useCallback(() => setActiveMenu(null), []),
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const triggers = Array.from(
      ref.current?.querySelectorAll<HTMLButtonElement>(".prava-menubar__trigger") ?? [],
    );
    const idx = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (idx === -1) return;
    const isRtl = direction === "rtl";
    if (e.key === (isRtl ? "ArrowRight" : "ArrowLeft")) {
      e.preventDefault();
      triggers[(idx - 1 + triggers.length) % triggers.length]?.focus();
    } else if (e.key === (isRtl ? "ArrowLeft" : "ArrowRight")) {
      e.preventDefault();
      triggers[(idx + 1) % triggers.length]?.focus();
    } else if (e.key === "Escape") {
      setActiveMenu(null);
      triggers[idx]?.focus();
    }
  };

  return (
    <MenubarContext.Provider
      value={{ activeMenu, setActiveMenu, anyOpen: activeMenu !== null }}
    >
      <div
        {...props}
        ref={ref}
        role="menubar"
        className={["prava-menubar", className].filter(Boolean).join(" ")}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </MenubarContext.Provider>
  );
}
