import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
} from "react";
import { useOutsidePress } from "../../internal/overlay";
import { usePravaConfig } from "../provider/PravaProvider";

type NavContextValue = {
  activeItem: string | null;
  setActiveItem: (id: string | null) => void;
};
const NavContext = createContext<NavContextValue>({
  activeItem: null,
  setActiveItem: () => {},
});

type NavItemContextValue = { itemId: string };
const NavItemContext = createContext<NavItemContextValue>({ itemId: "" });

export type NavigationMenuProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode;
};

export type NavigationMenuItemProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type NavigationMenuTriggerProps = HTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
};

export type NavigationMenuContentProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type NavigationMenuLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children?: ReactNode;
};

export function NavigationMenuLink({
  className,
  children,
  ...props
}: NavigationMenuLinkProps) {
  return (
    <a
      {...props}
      className={["prava-nav-menu__link", className].filter(Boolean).join(" ")}
    >
      {children}
    </a>
  );
}

export function NavigationMenuContent({
  className,
  children,
  id: idProp,
  ...props
}: NavigationMenuContentProps) {
  const { activeItem } = useContext(NavContext);
  const { itemId } = useContext(NavItemContext);
  const open = activeItem === itemId;

  return (
    <div
      {...props}
      role="group"
      className={["prava-nav-menu__content", className].filter(Boolean).join(" ")}
      data-open={open ? "" : undefined}
    >
      {open && children}
    </div>
  );
}

export function NavigationMenuTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  ...props
}: NavigationMenuTriggerProps) {
  const { activeItem, setActiveItem } = useContext(NavContext);
  const { itemId } = useContext(NavItemContext);
  const open = activeItem === itemId;

  return (
    <button
      {...props}
      type="button"
      aria-expanded={open}
      aria-haspopup="true"
      className={["prava-nav-menu__trigger", className].filter(Boolean).join(" ")}
      data-open={open ? "" : undefined}
      onClick={() => setActiveItem(open ? null : itemId)}
      onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => {
        if (e.key === "Enter" || e.key === " ") setActiveItem(open ? null : itemId);
        if (e.key === "Escape") setActiveItem(null);
        (onKeyDown as React.KeyboardEventHandler<HTMLButtonElement>)?.(e);
      }}
      onMouseEnter={() => setActiveItem(itemId)}
    >
      {children}
      <svg
        viewBox="0 0 16 16"
        width="12"
        height="12"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="prava-nav-menu__chevron"
        data-open={open ? "" : undefined}
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </button>
  );
}

export function NavigationMenuItem({
  className,
  children,
  ...props
}: NavigationMenuItemProps) {
  const itemId = useId();
  return (
    <NavItemContext.Provider value={{ itemId }}>
      <div
        {...props}
        className={["prava-nav-menu__item", className].filter(Boolean).join(" ")}
      >
        {children}
      </div>
    </NavItemContext.Provider>
  );
}

/**
 * A top navigation bar with link groups and optional mega-menu panels.
 * @example
 * ```tsx
 * import { NavigationMenu, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from '@pravalabs/ui/navigation-menu';
 * <NavigationMenu>
 *   <NavigationMenuItem>
 *     <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *     <NavigationMenuContent>
 *       <NavigationMenuLink href="/ui">Prava UI</NavigationMenuLink>
 *     </NavigationMenuContent>
 *   </NavigationMenuItem>
 * </NavigationMenu>
 * ```
 */
export function NavigationMenu({
  className,
  children,
  ...props
}: NavigationMenuProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { direction } = usePravaConfig();

  useOutsidePress(
    activeItem !== null,
    ref as React.RefObject<HTMLElement>,
    useCallback(() => setActiveItem(null), []),
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") setActiveItem(null);
  };

  return (
    <NavContext.Provider value={{ activeItem, setActiveItem }}>
      <nav
        {...props}
        ref={ref}
        role="navigation"
        className={["prava-nav-menu", className].filter(Boolean).join(" ")}
        onKeyDown={handleKeyDown}
        onMouseLeave={() => setActiveItem(null)}
      >
        <div role="menubar" className="prava-nav-menu__list">
          {children}
        </div>
      </nav>
    </NavContext.Provider>
  );
}
