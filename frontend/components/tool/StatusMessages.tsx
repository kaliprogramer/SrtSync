"use client";

import { AlertCircle } from "lucide-react";

type Props = {
  error: string | null;
  success: string | null;
};

export function StatusMessages(props: Props) {
  if (!props.error && !props.success) return null;

  return (
    <div className="space-y-2">
      {props.error && (
        <p className="flex items-start gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-950/30 dark:text-red-400">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
          {props.error}
        </p>
      )}
      {props.success && (
        <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
          {props.success}
        </p>
      )}
    </div>
  );
}