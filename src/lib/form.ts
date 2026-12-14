import { cn } from "@/lib/utils";

/** Shared text input / select / textarea styling for site forms */
export function inputCls(invalid: boolean) {
  return cn(
    "mt-2 block h-12 w-full rounded-xl border bg-background px-4 text-[0.95rem] text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground/70 focus:border-primary focus:ring-4 focus:ring-primary/10",
    invalid ? "border-destructive" : "border-input",
  );
}

/** Links an input to its error message for assistive tech */
export function fieldAria(id: string, err: unknown) {
  return {
    "aria-invalid": err ? true : undefined,
    "aria-describedby": err ? `${id}-error` : undefined,
  };
}

/** Submissions faster than this are almost certainly bots */
export const MIN_FILL_MS = 3000;
