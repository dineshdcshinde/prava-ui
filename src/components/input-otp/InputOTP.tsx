import { useId, useRef } from "react";
import type { ClipboardEvent, HTMLAttributes, KeyboardEvent } from "react";
import { useControllable } from "../../internal/useControllable";

export type InputOTPProps = Omit<HTMLAttributes<HTMLDivElement>, "onChange"> & {
  /** Number of slots. */
  length?: number;
  /** Visible label for assistive technology. */
  label: string;
  /** Controlled value. */
  value?: string;
  /** Called with every change. */
  onChange?: (value: string) => void;
  /** Called when all slots are filled. */
  onComplete?: (value: string) => void;
  /** Accept only digits or alphanumeric characters. */
  pattern?: "numeric" | "alphanumeric";
  disabled?: boolean;
  /** Accepts the error string from a form field. */
  error?: string;
  autoFocus?: boolean;
};

function allowed(char: string, pattern: "numeric" | "alphanumeric"): boolean {
  if (pattern === "numeric") return /^\d$/.test(char);
  return /^[a-zA-Z0-9]$/.test(char);
}

/**
 * A one-time password input made of individual character slots.
 * @example
 * ```tsx
 * import { InputOTP } from '@pravalabs/ui/input-otp';
 * <InputOTP length={6} label="Verification code" onComplete={verify} />
 * ```
 */
export function InputOTP({
  length = 6,
  label,
  value: valueProp,
  onChange,
  onComplete,
  pattern = "numeric",
  disabled,
  error,
  autoFocus,
  className,
  ...props
}: InputOTPProps) {
  const id = useId();
  const [value, setValue] = useControllable(valueProp, "", onChange);
  const slots = Array.from({ length });
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const update = (nextValue: string) => {
    setValue(nextValue);
    if (nextValue.length === length) onComplete?.(nextValue);
  };

  const onInput = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const char = raw.slice(-1); // last char (handles some IME)
    if (!char || !allowed(char, pattern)) {
      e.target.value = value[index] ?? "";
      return;
    }
    const arr = value.split("");
    arr[index] = char;
    // Fill forward if pasted character comes in via input event
    update(arr.join("").slice(0, length));
    refs.current[Math.min(index + 1, length - 1)]?.focus();
  };

  const onKeyDown = (index: number) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (value[index]) {
        const arr = value.split("");
        arr[index] = "";
        update(arr.join(""));
      } else if (index > 0) {
        refs.current[index - 1]?.focus();
        const arr = value.split("");
        arr[index - 1] = "";
        update(arr.join(""));
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      refs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      refs.current[index + 1]?.focus();
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData
      .getData("text")
      .split("")
      .filter((c) => allowed(c, pattern))
      .slice(0, length)
      .join("");
    update(text.padEnd(value.length > text.length ? value.length : text.length, " ").trim().slice(0, length));
    refs.current[Math.min(text.length, length - 1)]?.focus();
  };

  return (
    <div
      {...props}
      className={["prava-input-otp", className].filter(Boolean).join(" ")}
      data-disabled={disabled ? "" : undefined}
      data-invalid={error ? "" : undefined}
      onPaste={onPaste}
      role="group"
      aria-label={label}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <span id={`${id}-label`} className="prava-sr-only">{label}</span>
      {slots.map((_, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode={pattern === "numeric" ? "numeric" : "text"}
          maxLength={1}
          value={value[i] ?? ""}
          aria-label={`Digit ${i + 1} of ${length}`}
          className="prava-input-otp__slot"
          disabled={disabled}
          autoFocus={autoFocus && i === 0}
          autoComplete="one-time-code"
          onChange={onInput(i)}
          onKeyDown={onKeyDown(i)}
          onFocus={(e) => e.target.select()}
        />
      ))}
      {error && (
        <p id={`${id}-error`} className="prava-input-otp__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
