"use client";

import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  onClick: () => void;
  disabled: boolean;
  processing: boolean;
  fileCount: number;
};

export function ProcessButton(props: Props) {
  const label =
    props.fileCount > 1
      ? `Process & download ${props.fileCount} files`
      : "Process & download";

  return (
    <Button
      type="button"
      onClick={props.onClick}
      disabled={props.disabled || props.processing}
      className="h-11 w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50"
    >
      {props.processing ? (
        <>
          <Loader2 className="mr-2 size-4 animate-spin" />
          Processing…
        </>
      ) : (
        <>
          {label}
          <Download className="ml-2 size-4" />
        </>
      )}
    </Button>
  );
}