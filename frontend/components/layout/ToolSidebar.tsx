"use client";

import { Folder, Image as ImageIcon, LockKeyhole, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ToolSidebar() {
  return (
    <aside className="space-y-5">
      <h2 className="text-base font-semibold tracking-tight text-slate-800 dark:text-slate-200">
        Sponsored
      </h2>

      <Card className="overflow-hidden border-slate-200 bg-white shadow-md shadow-slate-200/50 dark:border-slate-800 dark:bg-[#161b26] dark:shadow-none">
        <CardContent className="p-4">
          <div className="flex h-36 flex-col items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200/70 p-4 text-center dark:border-slate-700 dark:from-slate-800/80 dark:to-slate-900">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Your ad here
            </span>
            <div className="mt-4 flex w-full items-center gap-3">
              <div className="flex-1 space-y-2">
                <div className="h-2.5 w-full rounded bg-slate-300 dark:bg-slate-700" />
                <div className="h-2.5 w-3/4 rounded bg-slate-300 dark:bg-slate-700" />
              </div>
              <ImageIcon className="size-10 text-slate-400 dark:text-slate-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">
          Quick stats &amp; features
        </h2>

        {[
          { icon: Zap, text: "Batch & instant processing" },
          { icon: LockKeyhole, text: "100% private (no uploads)" },
          { icon: Folder, text: "Supports .SRT & .VTT" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.text}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-[#161b26] dark:text-slate-300"
            >
              <Icon className="size-4 shrink-0 text-purple-600 dark:text-purple-400" />
              {item.text}
            </div>
          );
        })}
      </section>

      <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]">
        <CardHeader className="px-4 pb-2 pt-4">
          <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            How it works
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-purple-500" />
              Upload one or more subtitle files
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-purple-500" />
              Shift, merge, clean or convert
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-purple-500" />
              Check the live preview
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-purple-500" />
              Download the fixed files
            </li>
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}