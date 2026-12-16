import {
  createContext,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import type {
  ChangeEvent,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
} from "react";
import { useOutsidePress, usePresence } from "../../internal/overlay";
import { useControllable } from "../../internal/useControllable";

type CommandContextValue = {
  query: string;
  setQuery: (q: string) => void;
  id: string;
  close: () => void;
};

const CommandContext = createContext<CommandContextValue>({
  query: "",
  setQuery: () => {},
  id: "",
  close: () => {},
});

export type CommandProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
  /** aria-label for the command palette dialog */
  "aria-label"?: string;
};

export type CommandInputProps = HTMLAttributes<HTMLInputElement> & {
  placeholder?: string;
};

export type CommandListProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type CommandEmptyProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export type CommandGroupProps = HTMLAttributes<HTMLDivElement> & {
  heading?: string;
  children?: ReactNode;
};

export type CommandItemProps = HTMLAttributes<HTMLDivElement> & {
  value: string;
  disabled?: boolean;
  onSelect?: () => void;
  children?: ReactNode;
};

export type CommandSeparatorProps = HTMLAttributes<HTMLHRElement>;

export function CommandInput({
  placeholder = "Search…",
  className,
  onChange,
  ...props
}: CommandInputProps) {
  const { query, setQuery, id } = useContext(CommandContext);
  return (
    <div className="prava-command__search">
      <svg
        className="prava-command__search-icon"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="6.5" cy="6.5" r="4" />
        <path d="M11 11l2.5 2.5" />
      </svg>
      <input
        {...props}
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        className={["prava-command__input", className].filter(Boolean).join(" ")}
        value={query}
        placeholder={placeholder}
        autoFocus
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          setQuery(e.target.value);
          onChange?.(e);
        }}
      />
      {query && (
        <button
          type="button"
          className="prava-command__clear"
          aria-label="Clear search"
          onClick={() => setQuery("")}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export function CommandEmpty({ className, children, ...props }: CommandEmptyProps) {
  return (
    <div
      {...props}
      className={["prava-command__empty", className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}

export function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <hr
      {...props}
      className={["prava-command__separator", className].filter(Boolean).join(" ")}
    />
  );
}

export function CommandItem({
  value,
  disabled,
  onSelect,
  className,
  children,
  ...props
}: CommandItemProps) {
  const { query } = useContext(CommandContext);
  const matches =
    !query || value.toLowerCase().includes(query.toLowerCase());
  if (!matches) return null;

  return (
    <div
      {...props}
      role="option"
      aria-selected={false}
      aria-disabled={disabled || undefined}
      className={["prava-command__item", className].filter(Boolean).join(" ")}
      data-disabled={disabled ? "" : undefined}
      tabIndex={disabled ? undefined : -1}
      onClick={() => { if (!disabled) onSelect?.(); }}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          e.preventDefault();
          onSelect?.();
        }
      }}
    >
      {children}
    </div>
  );
}

export function CommandGroup({
  heading,
  className,
  children,
  ...props
}: CommandGroupProps) {
  return (
    <div
      {...props}
      role="group"
      aria-label={heading}
      className={["prava-command__group", className].filter(Boolean).join(" ")}
    >
      {heading && (
        <div className="prava-command__group-heading">{heading}</div>
      )}
      {children}
    </div>
  );
}

export function CommandList({
  className,
  children,
  id: idProp,
  ...props
}: CommandListProps) {
  const { id } = useContext(CommandContext);
  const ref = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      ref.current?.querySelectorAll<HTMLElement>(
        '[role="option"]:not([aria-disabled])',
      ) ?? [],
    );
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    }
  };

  return (
    <div
      {...props}
      ref={ref}
      id={idProp ?? `${id}-list`}
      role="listbox"
      className={["prava-command__list", className].filter(Boolean).join(" ")}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}

/**
 * A command palette / search overlay. Type to filter actions or navigation targets.
 * @example
 * ```tsx
 * import { Command, CommandInput, CommandList, CommandItem, CommandGroup } from '@pravalabs/ui/command';
 * <Command open={open} onOpenChange={setOpen}>
 *   <CommandInput placeholder="Search…" />
 *   <CommandList>
 *     <CommandGroup heading="Actions">
 *       <CommandItem value="new-file" onSelect={() => {}}>New file</CommandItem>
 *     </CommandGroup>
 *   </CommandList>
 * </Command>
 * ```
 */
export function Command({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
  "aria-label": ariaLabel = "Command palette",
}: CommandProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();
  const mounted = usePresence(open, dialogRef);

  // Open/close native dialog
  const prevOpen = useRef(false);
  if (prevOpen.current !== open) {
    prevOpen.current = open;
    if (typeof window !== "undefined") {
      const dialog = dialogRef.current;
      if (dialog) {
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
      }
    }
  }

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, [setOpen]);

  return (
    <CommandContext.Provider value={{ query, setQuery, id, close }}>
      <dialog
        ref={dialogRef}
        className="prava-command"
        aria-label={ariaLabel}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onKeyDown={(e: KeyboardEvent<HTMLDialogElement>) => {
          if (e.key === "Escape") { e.preventDefault(); close(); }
        }}
        onClick={(e) => {
          // Close on backdrop click
          if (e.target === e.currentTarget) close();
        }}
      >
        {mounted && (
          <div className="prava-command__panel">
            {children}
          </div>
        )}
      </dialog>
    </CommandContext.Provider>
  );
}
