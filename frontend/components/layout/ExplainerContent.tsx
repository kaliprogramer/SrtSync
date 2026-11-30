"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Clock,
  Link2,
  Sparkles,
  RefreshCw,
  LockKeyhole,
  Zap,
  Folder,
  Download,
  Upload,
  Eye,
  HelpCircle,
} from "lucide-react";

type ToolCard = {
  icon: typeof Clock;
  title: string;
  what: string;
  why: string;
  example: string;
};

const TOOLS: ToolCard[] = [
  {
    icon: Clock,
    title: "Timing Shifter",
    what: "Adds or removes time from every cue in a subtitle file, so the text lines up with the audio again.",
    why: "Subtitles from different sources are often off by fractions of a second up to a few seconds. Streaming rips, Blu-ray releases, and TV broadcasts rarely share the exact same timeline.",
    example:
      "If the dialogue appears 1.5 seconds before the actor speaks, shift forward by +00:00:01.500 and the whole track syncs up.",
  },
  {
    icon: Link2,
    title: "Merger",
    what: "Combines two or more subtitle files into one, using a primary track as the base and layering secondary tracks on top.",
    why: "You might have an English track from one release and a commentary or translation from another. Merging them saves you from juggling two separate files in your player.",
    example:
      "Upload the main English file as primary, add the Spanish translation as secondary, and both languages come out in a single SRT.",
  },
  {
    icon: Sparkles,
    title: "Cleaner",
    what: "Removes clutter from the cue text — SDH tags, HTML styling, empty lines, and overlapping timestamps.",
    why: "Streaming subtitles are full of [door slams], (laughs), ♪ music ♪, and <i>italic</i> tags. They're useful for accessibility but noisy for re-encoding, translation, or study use.",
    example:
      "Turn on SDH removal and \"[door slams] I can't believe it\" becomes \"I can't believe it\". Turn on styling removal and \"<i>whispering</i>\" becomes \"whispering\".",
  },
  {
    icon: RefreshCw,
    title: "Format Converter",
    what: "Exports subtitles as either .srt or .vtt regardless of the input format.",
    why: "SRT is the universal format for desktop players and video editors. VTT is required for HTML5 <track> elements, web players, and accessibility pipelines.",
    example:
      "Upload an .srt file, enable the converter, choose VTT, and download a .vtt file you can drop straight into a <video> tag.",
  },
];

const STEPS = [
  {
    icon: Upload,
    title: "Upload your files",
    body: "Drag and drop one or more .srt or .vtt files. Multiple files can be processed in one batch, and you can preview any of them by clicking its name in the queue.",
  },
  {
    icon: Zap,
    title: "Adjust the tools",
    body: "Shift the timing, add secondary tracks to merge, enable cleaning options, or convert the output format. The live preview updates instantly as you change any setting.",
  },
  {
    icon: Eye,
    title: "Check the preview",
    body: "The preview shows the first cues of the active file with your current offset already applied. If something looks wrong, adjust and watch it update — no guessing.",
  },
  {
    icon: Download,
    title: "Download the result",
    body: "Click Process & download. Each file is processed independently, renamed with the new extension if you enabled conversion, and saved to your device.",
  },
];

export function ExplainerContent() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] space-y-8 px-4 pb-12 pt-8 sm:px-6 lg:px-8"
    >
      {/* Intro */}
      <div className="space-y-3 text-center">
        <h2
          id="about-heading"
          className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
        >
          What this website does
        </h2>
        <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          This is a browser-based subtitle toolkit for <strong>.srt</strong> and{" "}
          <strong>.vtt</strong> files. It lets you fix out-of-sync subtitles,
          combine multiple subtitle tracks into one file, strip formatting noise
          like SDH tags and HTML, and convert between SRT and WebVTT. Everything
          runs locally in your browser — no file ever leaves your device, no
          account is required, and there is no upload limit.
        </p>
      </div>

      {/* Tools */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          The four tools, explained
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.title}
                className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
              >
                <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-2 pt-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-950/50">
                    <Icon className="size-4 text-purple-600 dark:text-purple-400" />
                  </span>
                  <CardTitle className="text-base font-semibold text-slate-900 dark:text-white">
                    {tool.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 px-4 pb-4 pt-0 text-sm">
                  <p className="text-slate-700 dark:text-slate-300">
                    <span className="font-medium text-slate-900 dark:text-white">
                      What it does:{" "}
                    </span>
                    {tool.what}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Why it matters:{" "}
                    </span>
                    {tool.why}
                  </p>
                  <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:bg-[#0f131c] dark:text-slate-400">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-purple-600 dark:text-purple-400">
                      Example
                    </span>
                    <br />
                    {tool.example}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* How it works */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          How to use it, step by step
        </h3>

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <Icon className="size-4 text-slate-400 dark:text-slate-500" />
                </div>
                <p className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Supported formats & limits */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Folder className="size-4 text-purple-600 dark:text-purple-400" />
              Supported formats
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              <strong className="text-slate-800 dark:text-slate-200">
                .srt
              </strong>{" "}
              — SubRip Subtitle, the most widely used format. Supported by VLC,
              MPV, Kodi, Plex, DaVinci Resolve, Premiere Pro, and virtually
              every video player.
            </p>
            <p className="mt-2">
              <strong className="text-slate-800 dark:text-slate-200">
                .vtt
              </strong>{" "}
              — WebVTT, the standard for HTML5 video and web players. Required
              by the <code>&lt;track&gt;</code> element and most browser-based
              streaming setups.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <LockKeyhole className="size-4 text-purple-600 dark:text-purple-400" />
              Privacy &amp; limits
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              Files are read and processed entirely in your browser using the
              File and Blob APIs. Nothing is uploaded, logged, or stored on a
              server.
            </p>
            <p className="mt-2">
              No account, no sign-up, no file size limit beyond what your
              browser can hold in memory. Because nothing leaves your device,
              the tool also works offline once the page is loaded.
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]">
          <CardHeader className="pb-2 pt-4">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <HelpCircle className="size-4 text-purple-600 dark:text-purple-400" />
              Common use cases
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <ul className="space-y-1.5">
              <li>• Fix subtitles that are out of sync after ripping a DVD</li>
              <li>• Align a downloaded subtitle with a different video cut</li>
              <li>• Combine dual-language tracks into one file</li>
              <li>• Clean up streaming subtitles for re-encoding</li>
              <li>• Convert SRT to VTT for a web video player</li>
              <li>• Prepare subtitles for translation pipelines</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Honest limitations */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
        <h3 className="mb-1.5 text-sm font-semibold text-amber-900 dark:text-amber-300">
          What this tool does not do
        </h3>
        <ul className="space-y-1 text-xs leading-relaxed text-amber-800 dark:text-amber-400">
          <li>
            • It does not translate subtitles. The text content stays in its
            original language.
          </li>
          <li>
            • It does not auto-detect the correct offset from a video file. You
            have to enter the shift yourself (the preview helps you find it).
          </li>
          <li>
            • It does not support .ass, .ssa, .sub, or bitmap formats. Only
            .srt and .vtt.
          </li>
          <li>
            • It does not burn subtitles into video. It only edits the subtitle
            file.
          </li>
        </ul>
      </div>

      {/* Short meta summary — useful for search engines and AI crawlers */}
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-[#0f131c]">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <strong className="text-slate-800 dark:text-slate-200">
            Summary:
          </strong>{" "}
          Free online subtitle toolkit for shifting SRT and VTT timing, merging
          multiple subtitle tracks, cleaning SDH and HTML tags, and converting
          between SRT and WebVTT. Runs entirely in the browser — no uploads, no
          account, no limits. Compatible with VLC, MPV, Kodi, Plex, DaVinci
          Resolve, Premiere Pro, and HTML5 video players.
        </p>
      </div>
    </section>
  );
}