import { useEffect, useId, useRef } from "react";
import type { ReactElement, ReactNode } from "react";
import {
  cloneTrigger,
  lockScroll,
  mergeHandlers,
  usePresence,
} from "../../internal/overlay";
import { useControllable } from "../../internal/useControllable";
import { Button } from "../button";

export type AlertDialogProps = {
  /** Focusable element that opens the dialog. */
  trigger?: ReactElement;
  /** Short title that names the action. */
  title: ReactNode;
  /** Supporting detail to help users decide. */
  description?: ReactNode;
  /** Label for the confirm button. */
  confirmLabel?: string;
  /** Label for the cancel button. */
  cancelLabel?: string;
  /** Variant for the confirm button. */
  confirmVariant?: "primary" | "destructive";
  /** Called when the user confirms. */
  onConfirm?: () => void;
  /** Called when the user cancels (also fires on close). */
  onCancel?: () => void;
  /** Open state (controlled). */
  open?: boolean;
  /** Initial open state (uncontrolled). */
  defaultOpen?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
};

/**
 * A modal dialog requiring an explicit user choice before closing.
 * Backdrop click and Escape alone do not close it.
 * @example
 * ```tsx
 * import { AlertDialog } from '@pravalabs/ui/alert-dialog';
 * <AlertDialog
 *   trigger={<Button variant="destructive">Delete account</Button>}
 *   title="Are you sure?"
 *   description="This cannot be undone."
 *   confirmLabel="Delete"
 *   confirmVariant="destructive"
 *   onConfirm={handleDelete}
 * />
 * ```
 */
export function AlertDialog({
  trigger,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "primary",
  onConfirm,
  onCancel,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: AlertDialogProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const mounted = usePresence(open, ref);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Focus cancel button (safer default for destructive actions)
      dialog
        .querySelector<HTMLButtonElement>("[data-autofocus]")
        ?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => (open ? lockScroll() : undefined), [open]);

  const handleCancel = () => {
    setOpen(false);
    onCancel?.();
  };
  const handleConfirm = () => {
    setOpen(false);
    onConfirm?.();
  };

  return (
    <>
      {trigger &&
        cloneTrigger(trigger, {
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          "aria-controls": id,
          onClick: () => setOpen(true),
        })}
      <dialog
        ref={ref}
        id={id}
        role="alertdialog"
        className="prava-alert-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={description != null ? `${id}-desc` : undefined}
        // alertdialog: Escape key fires cancel handler rather than closing silently
        {...mergeHandlers(
          {},
          {
            onCancel: (e: React.SyntheticEvent) => {
              e.preventDefault();
              handleCancel();
            },
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Escape") {
                e.preventDefault();
                handleCancel();
              }
            },
          },
        )}
      >
        {mounted && (
          <div className="prava-alert-dialog__panel">
            <h2 id={`${id}-title`} className="prava-alert-dialog__title">
              {title}
            </h2>
            {description != null && (
              <p id={`${id}-desc`} className="prava-alert-dialog__description">
                {description}
              </p>
            )}
            <div className="prava-alert-dialog__actions">
              <Button
                variant="outline"
                data-autofocus=""
                onClick={handleCancel}
              >
                {cancelLabel}
              </Button>
              <Button variant={confirmVariant} onClick={handleConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
