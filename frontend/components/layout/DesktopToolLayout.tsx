"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileDropzone } from "@/components/file-dropzone";
import { CleanerPanel } from "@/components/tool/CleanerPanel";
import { ConverterPanel } from "@/components/tool/ConverterPanel";
import { FileQueue } from "@/components/tool/FileQueue";
import { MergerPanel } from "@/components/tool/MergerPanel";
import { OffsetPanel } from "@/components/tool/OffsetPanel";
import { PreviewPanel } from "@/components/tool/PreviewPanel";
import { StatusMessages } from "@/components/tool/StatusMessages";
import { ToolSidebar } from "@/components/layout/ToolSidebar";
import type { CleanOptions, SubFormat } from "@/lib/subtitles";

type Props = {
  onPrimaryFiles: (files: File | File[] | null) => void;
  queue: {
    files: File[];
    activeIndex: number;
    onSelect: (i: number) => void;
    onRemove: (i: number) => void;
    onClear: () => void;
  };
  timing: React.ComponentProps<typeof OffsetPanel>;
  merger: React.ComponentProps<typeof MergerPanel>;
  cleaner: {
    enabled: boolean;
    onEnabledChange: (v: boolean) => void;
    options: CleanOptions;
    onOptionChange: (key: keyof CleanOptions, value: boolean) => void;
  };
  converter: {
    enabled: boolean;
    onEnabledChange: (v: boolean) => void;
    format: SubFormat;
    onFormatChange: (f: SubFormat) => void;
  };
  preview: React.ComponentProps<typeof PreviewPanel>;
  status: { error: string | null; success: string | null };
  process: {
    onClick: () => void;
    processing: boolean;
    fileCount: number;
    label: string;
  };
  offsetLabel: string;
};

export function DesktopToolLayout(props: Props) {
  return (
    <main className="mx-auto hidden max-w-[1440px] px-8 pb-16 pt-8 lg:block">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white xl:text-3xl">
          Professional Subtitle Timing Shifter, Merger &amp; Cleaner
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 xl:text-base">
          Batch-process multiple subtitle tracks, sync milliseconds and clean
          formatting directly in your browser.
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
          1. Upload files · 2. Adjust the tools on the left · 3. Process &amp;
          download
        </p>
      </div>

      <div className="grid grid-cols-[330px_minmax(0,1fr)_270px] items-start gap-6 xl:grid-cols-[360px_minmax(0,1fr)_290px]">
        <div className="space-y-5">
          <h2 className="text-base font-semibold tracking-tight text-slate-800 dark:text-slate-200">
            Tools
          </h2>

          <Card className="border-purple-500/40 bg-white shadow-md shadow-slate-200/50 dark:border-purple-500/50 dark:bg-[#161b26] dark:shadow-none">
            <CardHeader className="px-5 pb-3 pt-5">
              <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
                1. Timing offset
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <OffsetPanel {...props.timing} />
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-md shadow-slate-200/50 dark:border-slate-800 dark:bg-[#161b26] dark:shadow-none">
            <CardHeader className="px-5 pb-3 pt-5">
              <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
                2. Merger
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <MergerPanel {...props.merger} />
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-md shadow-slate-200/50 dark:border-slate-800 dark:bg-[#161b26] dark:shadow-none">
            <CardHeader className="px-5 pb-3 pt-5">
              <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
                3. Cleaner
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <CleanerPanel
                idPrefix="desktop"
                enabled={props.cleaner.enabled}
                onEnabledChange={props.cleaner.onEnabledChange}
                options={props.cleaner.options}
                onOptionChange={props.cleaner.onOptionChange}
              />
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-md shadow-slate-200/50 dark:border-slate-800 dark:bg-[#161b26] dark:shadow-none">
            <CardHeader className="px-5 pb-3 pt-5">
              <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
                4. Format converter
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <ConverterPanel
                enabled={props.converter.enabled}
                onEnabledChange={props.converter.onEnabledChange}
                format={props.converter.format}
                onFormatChange={props.converter.onFormatChange}
              />
            </CardContent>
          </Card>
        </div>

        <div className="min-w-0 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold tracking-tight text-slate-800 dark:text-slate-200">
              Upload &amp; live preview
            </h2>
            <div className="flex items-center gap-2">
              {props.queue.files.length > 0 && (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-[#161b26] dark:text-slate-300">
                  {props.queue.files.length}{" "}
                  {props.queue.files.length === 1 ? "file" : "files"} loaded
                </span>
              )}
              <span className="rounded-full border border-purple-200 bg-purple-50 px-3 py-0.5 font-mono text-xs font-semibold text-purple-700 dark:border-purple-500/30 dark:bg-purple-950/40 dark:text-purple-300">
                Offset: {props.offsetLabel}
              </span>
            </div>
          </div>

          <Card className="border-slate-200 bg-white shadow-lg shadow-slate-200/50 dark:border-slate-800 dark:bg-[#161b26] dark:shadow-none">
            <CardContent className="space-y-5 p-6">
              <FileDropzone
                multiple
                onFileSelect={(fileOrFiles: unknown) =>
                  props.onPrimaryFiles(fileOrFiles as File | File[] | null)
                }
              />

              <FileQueue {...props.queue} />

              <PreviewPanel {...props.preview} />

              <StatusMessages {...props.status} />

              <Button
                type="button"
                onClick={props.process.onClick}
                disabled={props.process.fileCount === 0 || props.process.processing}
                className="mx-auto flex h-12 w-full max-w-sm rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-base font-semibold text-white shadow-lg shadow-purple-600/25 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50"
              >
                {props.process.processing ? (
                  <>
                    <Loader2 className="mr-2 size-5 animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    {props.process.label}
                    <ArrowRight className="ml-2 size-5" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <ToolSidebar />
      </div>
    </main>
  );
}