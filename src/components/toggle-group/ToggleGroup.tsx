import {
  createContext,
  useCallback,
  useContext,
  useRef,
} from "react";
import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { useControllable } from "../../internal/useControllable";
import { usePravaConfig } from "../provider/PravaProvider";

type ToggleGroupContextValue = {
  type: "single" | "multiple";
  value: string | string[];
  onItemChange: (itemValue: string) => void;
  variant: "outline" | "ghost";
  size: "sm" | "md" | "lg";
  disabled?: boolean;
};

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  type: "single",
  value: "",
  onItemChange: () => {},
  variant: "ghost",
  size: "md",
});

export type ToggleGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> & {
  type: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  variant?: "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  "aria-label": string;
  children?: ReactNode;
};

export type ToggleGroupItemProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-pressed"
> & {
  value: string;
  children?: ReactNode;
};

export function ToggleGroupItem({
  value,
  disabled,
  className,
  children,
  onClick,
  ...props
}: ToggleGroupItemProps) {
  const ctx = useContext(ToggleGroupContext);
  const pressed = Array.isArray(ctx.value)
    ? ctx.value.includes(value)
    : ctx.value === value;

  return (
    <button
      {...props}
      type="button"
      disabled={disabled ?? ctx.disabled}
      aria-pressed={pressed}
      data-pressed={pressed ? "" : undefined}
      data-variant={ctx.variant}
      data-size={ctx.size}
      tabIndex={ctx.type === "single" && !pressed ? -1 : 0}
      className={["prava-toggle prava-toggle-group__item", className]
        .filter(Boolean)
        .join(" ")}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        ctx.onItemChange(value);
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}

/**
 * A group of Toggle buttons sharing a selection state.
 * @example
 * ```tsx
 * import { ToggleGroup, ToggleGroupItem } from '@pravalabs/ui/toggle-group';
 * <ToggleGroup type="single" aria-label="Alignment">
 *   <ToggleGroupItem value="left" aria-label="Left">L</ToggleGroupItem>
 * </ToggleGroup>
 * ```
 */
export function ToggleGroup({
  type,
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = "ghost",
  size = "md",
  disabled,
  className,
  children,
  onKeyDown,
  ...props
}: ToggleGroupProps) {
  const defaultVal = defaultValue ?? (type === "single" ? "" : []);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [value, setValue] = useControllable<any>(valueProp, defaultVal, onValueChange);
  const { direction } = usePravaConfig();
  const ref = useRef<HTMLDivElement>(null);

  const onItemChange = useCallback(
    (itemValue: string) => {
      if (type === "single") {
        setValue(itemValue);
      } else {
        const arr = Array.isArray(value) ? value : [];
        const next = arr.includes(itemValue)
          ? arr.filter((v: string) => v !== itemValue)
          : [...arr, itemValue];
        setValue(next);
      }
    },
    [type, value, setValue],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (type !== "single") return;
    const items = Array.from(
      ref.current?.querySelectorAll<HTMLButtonElement>(
        ".prava-toggle-group__item:not(:disabled)",
      ) ?? [],
    );
    const idx = items.indexOf(e.target as HTMLButtonElement);
    if (idx === -1) return;
    const isRtl = direction === "rtl";
    if (
      e.key === (isRtl ? "ArrowRight" : "ArrowLeft") ||
      e.key === "ArrowUp"
    ) {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (
      e.key === (isRtl ? "ArrowLeft" : "ArrowRight") ||
      e.key === "ArrowDown"
    ) {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    }
    onKeyDown?.(e);
  };

  return (
    <ToggleGroupContext.Provider
      value={{ type, value, onItemChange, variant, size, disabled }}
    >
      <div
        {...props}
        ref={ref}
        role="group"
        className={["prava-toggle-group", className].filter(Boolean).join(" ")}
        data-variant={variant}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </ToggleGroupContext.Provider>
  );
}
