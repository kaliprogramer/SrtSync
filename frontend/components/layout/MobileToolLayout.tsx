"use client";
import { ExplainerContent } from "@/components/layout/ExplainerContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Clock, Link2, RefreshCw, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileDropzone } from "@/components/file-dropzone";
import { CleanerPanel } from "@/components/tool/CleanerPanel";
import { ConverterPanel } from "@/components/tool/ConverterPanel";
import { FileQueue } from "@/components/tool/FileQueue";
import { MergerPanel } from "@/components/tool/MergerPanel";
import { OffsetPanel } from "@/components/tool/OffsetPanel";
import { PreviewPanel } from "@/components/tool/PreviewPanel";
import { ProcessButton } from "@/components/tool/ProcessButton";
import { StatusMessages } from "@/components/tool/StatusMessages";
import type { CleanOptions, SubFormat } from "@/lib/subtitles";

export type MobileTab = "timing" | "merge" | "clean" | "convert";

type Props = {
  // Upload
  onPrimaryFiles: (files: File | File[] | null) => void;
  queue: {
    files: File[];
    activeIndex: number;
    onSelect: (i: number) => void;
    onRemove: (i: number) => void;
    onClear: () => void;
  };
  // Tab
  tab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
  // Timing
  timing: React.ComponentProps<typeof OffsetPanel>;
  // Merger
  merger: React.ComponentProps<typeof MergerPanel>;
  // Cleaner
  cleaner: {
    enabled: boolean;
    onEnabledChange: (v: boolean) => void;
    options: CleanOptions;
    onOptionChange: (key: keyof CleanOptions, value: boolean) => void;
  };
  // Converter
  converter: {
    enabled: boolean;
    onEnabledChange: (v: boolean) => void;
    format: SubFormat;
    onFormatChange: (f: SubFormat) => void;
  };
  // Preview + download
  preview: React.ComponentProps<typeof PreviewPanel>;
  status: { error: string | null; success: string | null };
  process: { onClick: () => void; processing: boolean; fileCount: number };
};

const TABS: { id: MobileTab; label: string; icon: typeof Clock }[] = [
  { id: "timing", label: "Timing", icon: Clock },
  { id: "merge", label: "Merge", icon: Link2 },
  { id: "clean", label: "Clean", icon: Sparkles },
  { id: "convert", label: "Format", icon: RefreshCw },
];

export function MobileToolLayout(props: Props) {
  return (
    <>
    <main className="mx-auto w-full max-w-lg space-y-4 px-4 pb-12 pt-3 lg:hidden">
      <header className="space-y-1 text-center">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          Subtitle Shifter, Merger &amp; Cleaner
        </h1>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Upload .srt or .vtt files, fix the timing, merge tracks and export.
          Everything runs in your browser.
        </p>
      </header>

      <Card className="border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-[#141821]">
        <CardHeader className="pb-2 pt-4">
          <CardTitle className="text-sm font-semibold text-slate-900 dark:text-white">
            Step 1 · Upload subtitles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-4 pt-0">
          <FileDropzone
            multiple
            onFileSelect={(fileOrFiles: unknown) =>
              props.onPrimaryFiles(fileOrFiles as File | File[] | null)
            }
          />
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Accepts .srt and .vtt files. Nothing is uploaded to a server.
          </p>
          <FileQueue {...props.queue} />
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-[#141821]">
        <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#10131b]">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = props.tab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => props.onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 border-b-2 py-2.5 text-[10px] font-semibold transition-colors ${
                  isActive
                    ? "border-purple-600 text-purple-600 dark:border-purple-500 dark:text-white"
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <CardContent className="space-y-3 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Step 2 · Adjust your subtitles
          </p>
          {props.tab === "timing" && <OffsetPanel {...props.timing} />}
          {props.tab === "merge" && <MergerPanel {...props.merger} />}
          {props.tab === "clean" && (
            <CleanerPanel
              idPrefix="mobile"
              enabled={props.cleaner.enabled}
              onEnabledChange={props.cleaner.onEnabledChange}
              options={props.cleaner.options}
              onOptionChange={props.cleaner.onOptionChange}
            />
          )}
          {props.tab === "convert" && (
            <ConverterPanel
              enabled={props.converter.enabled}
              onEnabledChange={props.converter.onEnabledChange}
              format={props.converter.format}
              onFormatChange={props.converter.onFormatChange}
            />
          )}
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-[#141821]">
        <CardContent className="space-y-3 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Step 3 · Preview &amp; download
          </p>
          <PreviewPanel {...props.preview} />
          <StatusMessages {...props.status} />
          <ProcessButton
            onClick={props.process.onClick}
            processing={props.process.processing}
            fileCount={props.process.fileCount}
            disabled={props.process.fileCount === 0}
          />
        </CardContent>
      </Card>
    </main>
    {/* Below-page content + footer (shown at every breakpoint) */}
      <div className="lg:hidden">
        <ExplainerContent />
        <SiteFooter />
      </div>
    </>
  );
}