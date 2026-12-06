import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared input styling for every form on the site. */
export const inputClass =
  "min-h-12 w-full rounded-control border border-border bg-background px-4 text-text " +
  "transition-[border-color,box-shadow] duration-200 placeholder:text-text-muted hover:border-secondary/60 " +
  "focus-visible:border-secondary focus-visible:ring-2 focus-visible:ring-secondary/25 focus-visible:outline-none " +
  "aria-[invalid=true]:border-danger";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  /** Shows a red asterisk after the label. */
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label, control and inline error message with the right aria wiring. */
export function Field({ id, label, error, optional, required, className, children }: FieldProps) {
  return (
    <div className={cn("mb-4", className)}>
      <label htmlFor={id} className="text-small text-primary mb-1.5 block font-semibold">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-danger ml-0.5">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
        {optional && <span className="text-text-muted font-normal"> (optional)</span>}
      </label>
      {children}
      <p
        id={`${id}-error`}
        aria-live="polite"
        className={cn("text-small text-danger mt-1.5 min-h-5", !error && "sr-only")}
      >
        {error}
      </p>
    </div>
  );
}
