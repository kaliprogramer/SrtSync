"use client";

import Link from "next/link";
import {
  Upload,
  SlidersHorizontal,
  Eye,
  Download,
  Clock,
  Link2,
  Sparkles,
  RefreshCw,
  ChevronRight,
  MousePointerClick,
  FileCheck2,
  ShieldCheck,
  MonitorSmartphone,
} from "lucide-react";
import { Navbar } from "@/components/main/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* ======================================================================== */
/* Data                                                                     */
/* ======================================================================== */

const STEPS = [
  {
    number: 1,
    icon: Upload,
    title: "Upload your subtitle files",
    summary:
      "Drag and drop one or more .srt or .vtt files into the upload area.",
    details: [
      "You can drop a single file or a whole batch — every file in the queue is processed on export.",
      "Click any file name in the queue to make it the active preview.",
      "Files are read into the browser's memory using the File API. Nothing is sent over the network.",
      "Duplicate files (same name, size, and modification time) are ignored automatically.",
    ],
  },
  {
    number: 2,
    icon: SlidersHorizontal,
    title: "Adjust the tools you need",
    summary:
      "Shift the timing, add secondary tracks to merge, enable cleaning, or convert the output format.",
    details: [
      "Timing Shifter — add or remove hours, minutes, seconds, and milliseconds. Choose Delay (+) if subtitles are too early, Advance (−) if they're too late.",
      "Merger — add secondary .srt or .vtt files; their cues are combined with every primary file on export.",
      "Cleaner — toggle SDH removal, HTML/styling stripping, overlap fixing, and empty-cue removal independently.",
      "Format Converter — export as .srt or .vtt regardless of the input format.",
    ],
  },
  {
    number: 3,
    icon: Eye,
    title: "Check the live preview",
    summary:
      "The preview shows the first few cues of the active file with your current settings already applied.",
    details: [
      "Timestamps reflect your offset, so a cue at 00:01:23 with a +1s shift displays as 00:01:24.",
      "Text reflects the Cleaner — if you enabled SDH removal, you'll see the cleaned text in the preview.",
      "The preview updates instantly as you change any setting, so you can fine-tune by eye.",
      "If the preview looks right, the exported file will look right.",
    ],
  },
  {
    number: 4,
    icon: Download,
    title: "Process and download",
    summary:
      "Click Process & download and every queued file is processed individually.",
    details: [
      "Each file goes through the same pipeline: parse → shift → merge → clean → serialize → download.",
      "If the Format Converter is on, the extension is changed to the target format.",
      "Files are saved one at a time to your device with a small delay between downloads.",
      "A success message confirms how many files were exported.",
    ],
  },
];

const TOOL_GROUPS = [
  {
    icon: Clock,
    title: "Timing Shifter",
    color: "purple",
    what: "Adds or removes a fixed offset from every cue.",
    steps: [
      "Enter the offset — hours, minutes, seconds, milliseconds.",
      "Choose Delay (+) to push cues later, or Advance (−) to pull them earlier.",
      "Optionally restrict the shift to a time range instead of the entire file.",
      "Watch the preview update, then export.",
    ],
    tip: "A good way to find the right offset: shift by a round number first (e.g. +1s), then fine-tune in milliseconds.",
  },
  {
    icon: Link2,
    title: "Subtitle Merger",
    color: "blue",
    what: "Combines cues from one or more secondary files into your primary files.",
    steps: [
      "Upload at least one primary file.",
      "Add one or more secondary .srt or .vtt files.",
      "Enable the merge toggle.",
      "Process — every primary file is exported with the secondary cues included.",
    ],
    tip: "If two tracks overlap in time, both cues are kept. Turn on the Cleaner's overlap fix to trim them.",
  },
  {
    icon: Sparkles,
    title: "Subtitle Cleaner",
    color: "emerald",
    what: "Removes clutter from the cue text and fixes structural issues.",
    steps: [
      "Toggle the Cleaner on.",
      "Pick which cleaning steps to apply — SDH, styling, overlap, empty lines.",
      "Each option is independent; you can enable as many or as few as you need.",
      "Preview the cleaned result before exporting.",
    ],
    tip: "SDH removal strips [bracketed], (parenthetical), and ♪ music ♪ content. Styling removal strips HTML and ASS-style tags.",
  },
  {
    icon: RefreshCw,
    title: "Format Converter",
    color: "amber",
    what: "Re-serializes every file as either .srt or .vtt.",
    steps: [
      "Enable the Format Converter.",
      "Choose the target format — .srt for desktop players, .vtt for web players.",
      "Click Process & download.",
      "Each output file is renamed with the new extension.",
    ],
    tip: "If the converter is off, each file keeps its original format. Mixing .srt and .vtt in one batch is fine — each is converted independently.",
  },
];

const UNDER_THE_HOOD = [
  {
    title: "Parsing",
    body: "Each file is read as plain text, normalized for line endings, split into blocks, and each block is parsed into a cue with a start time, end time, and text. SRT and VTT share the same underlying structure — only the millisecond separator and the WEBVTT header differ.",
  },
  {
    title: "Processing",
    body: "Shifting adds or removes a fixed number of milliseconds from each cue's start and end. Merging concatenates cue lists and sorts by start time. Cleaning applies regex-based text transforms, then optionally removes overlaps by trimming end times to the next cue's start.",
  },
  {
    title: "Serializing",
    body: "Processed cues are written back out in the target format. SRT gets numbered cues and comma-separated milliseconds; VTT gets a WEBVTT header and dot-separated milliseconds. The result is a plain text file, downloaded via a Blob URL.",
  },
  {
    title: "Downloading",
    body: "No server is involved. A Blob is created in memory, an object URL is attached to a temporary anchor element, the anchor is clicked programmatically, and the file lands in your browser's default download location.",
  },
];

/* ======================================================================== */
/* Page                                                                     */
/* ======================================================================== */

const COLOR_STYLES: Record<string, string> = {
  purple:
    "bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400",
  blue: "bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400",
  emerald:
    "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
  amber:
    "bg-amber-100 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950/50">
            <MousePointerClick className="size-5 text-purple-600 dark:text-purple-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            How it works
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            A walkthrough of the four steps — upload, adjust, preview, download
            — plus a short explainer for each tool and what happens under the
            hood when you click Process.
          </p>
        </header>

        {/* The 4 steps */}
        <section className="mb-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            The four steps
          </h2>

          <ol className="space-y-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
                >
                  <div className="flex items-start gap-4 p-5">
                    <div className="flex flex-col items-center gap-2">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-purple-600 text-sm font-bold text-white">
                        {step.number}
                      </span>
                      <Icon className="size-4 text-slate-400 dark:text-slate-500" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 text-base font-semibold text-slate-900 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">
                        {step.summary}
                      </p>
                      <ul className="space-y-1.5">
                        {step.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                          >
                            <ChevronRight className="mt-0.5 size-3 shrink-0 text-purple-500 dark:text-purple-400" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Each tool */}
        <section className="mb-12">
          <h2 className="mb-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            Each tool, explained
          </h2>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            What each panel does, how to use it, and one practical tip per tool.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {TOOL_GROUPS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card
                  key={tool.title}
                  className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
                >
                  <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2 pt-4">
                    <span
                      className={`flex size-8 items-center justify-center rounded-lg ${COLOR_STYLES[tool.color]}`}
                    >
                      <Icon className="size-4" />
                    </span>
                    <CardTitle className="text-sm font-semibold text-slate-900 dark:text-white">
                      {tool.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 px-4 pb-4 pt-0">
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {tool.what}
                    </p>
                    <ol className="space-y-1">
                      {tool.steps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                        >
                          <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <p className="rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-slate-500 dark:bg-[#0f131c] dark:text-slate-400">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        Tip:{" "}
                      </span>
                      {tool.tip}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Under the hood */}
        <section className="mb-12">
          <h2 className="mb-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            What happens under the hood
          </h2>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            For the curious — the four stages every file goes through.
          </p>

          <div className="space-y-2">
            {UNDER_THE_HOOD.map((stage, index) => (
              <div
                key={stage.title}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#161b26]"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {stage.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Guarantees */}
        <section className="mb-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            What you can rely on
          </h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#161b26]">
              <ShieldCheck className="mb-2 size-5 text-emerald-600 dark:text-emerald-400" />
              <p className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
                Private by default
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Files are read and processed entirely in your browser. No
                upload, no logging, no storage.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#161b26]">
              <FileCheck2 className="mb-2 size-5 text-blue-600 dark:text-blue-400" />
              <p className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
                Format-safe output
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Every export is re-serialized from scratch, so the output is
                guaranteed valid .srt or .vtt.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#161b26]">
              <MonitorSmartphone className="mb-2 size-5 text-purple-600 dark:text-purple-400" />
              <p className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
                Same on mobile
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Every feature works on phone and desktop — the layout changes,
                the tools don&apos;t.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 p-6 text-center dark:border-purple-900/40 dark:from-purple-950/30 dark:to-indigo-950/30">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            Ready to try it?
          </h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Upload a subtitle file and see the live preview update as you adjust
            the settings.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-500"
            >
              Open the tool
            </Link>
            <Link
              href="/faq"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#161b26] dark:text-slate-300 dark:hover:bg-[#1c212e]"
            >
              Read the FAQ
            </Link>
          </div>
        </section>

        {/* Back links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            href="/"
            className="font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            ← Back to the tool
          </Link>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <Link
            href="/about"
            className="font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            About this project
          </Link>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <Link
            href="/faq"
            className="font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            FAQ
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}