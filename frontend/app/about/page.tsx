"use client";

import Link from "next/link";
import {
  Clock,
  Link2,
  Sparkles,
  RefreshCw,
  LockKeyhole,
  Code2,
  Users,
  Heart,
  BookOpen,
} from "lucide-react";
import { Navbar } from "@/components/main/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TOOLS = [
  {
    icon: Clock,
    title: "Timing Shifter",
    body: "Adds or removes milliseconds from every cue so subtitles line up with the audio. Supports whole-file shifts and range-only shifts.",
  },
  {
    icon: Link2,
    title: "Subtitle Merger",
    body: "Combines one or more secondary subtitle tracks into every uploaded primary file. All cues are sorted by time on export.",
  },
  {
    icon: Sparkles,
    title: "Subtitle Cleaner",
    body: "Removes SDH tags, HTML markup, empty cues, and overlapping timestamps. Each option is independently toggleable.",
  },
  {
    icon: RefreshCw,
    title: "SRT ⇄ VTT Converter",
    body: "Re-serializes any uploaded file as either .srt or .vtt, with the correct header and separator for each format.",
  },
];

const FORMATS = [
  {
    name: "SRT (SubRip)",
    detail:
      "Widely supported by VLC, MPV, Kodi, Plex, DaVinci Resolve, and Premiere Pro.",
    ext: ".srt",
  },
  {
    name: "VTT (WebVTT)",
    detail:
      "Required by HTML5 <track>, HLS, DASH, and most browser-based players.",
    ext: ".vtt",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950/50">
            <BookOpen className="size-5 text-purple-600 dark:text-purple-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            About this project
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            A small, focused subtitle toolkit built for editors, translators,
            and anyone tired of out-of-sync subtitles.
          </p>
        </header>

        {/* What it is */}
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            What this site is
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            This is a free, browser-based toolkit for editing{" "}
            <strong className="text-slate-800 dark:text-slate-200">.srt</strong>{" "}
            and{" "}
            <strong className="text-slate-800 dark:text-slate-200">.vtt</strong>{" "}
            subtitle files. It focuses on the four most common fixes people need
            when working with subtitles: shifting the timing so they sync with
            the audio, merging multiple tracks into one, cleaning formatting
            noise, and converting between the two most widely used formats.
          </p>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every feature runs entirely in your browser. Nothing is uploaded to
            a server, no account is required, and no files are ever stored. You
            can open the developer tools, watch the Network tab, and verify that
            no requests are made during processing.
          </p>
        </section>

        {/* Why it exists */}
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            Why it exists
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Subtitle work is unglamorous. The tools that solve it tend to fall
            into one of three camps: professional desktop software that costs
            money and assumes expertise, online tools that upload your files to
            someone else's server, or command-line scripts that require Python
            and a tutorial to use. None of those are right when you just want to
            nudge a track by half a second or strip some [SDH tags] out of a
            file before re-encoding.
          </p>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            This site is meant to sit in the gap: a browser tab, no install, no
            upload, no account, and features that map to specific real tasks
            without burying them under menus.
          </p>
        </section>

        {/* Tools */}
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            The four tools
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card
                  key={tool.title}
                  className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
                >
                  <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-1.5 pt-3">
                    <span className="flex size-7 items-center justify-center rounded-md bg-purple-100 dark:bg-purple-950/50">
                      <Icon className="size-3.5 text-purple-600 dark:text-purple-400" />
                    </span>
                    <CardTitle className="text-sm font-semibold text-slate-900 dark:text-white">
                      {tool.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-3 pb-3 pt-0 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {tool.body}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Formats */}
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            Supported formats
          </h2>
          <div className="space-y-2">
            {FORMATS.map((format) => (
              <div
                key={format.ext}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#161b26]"
              >
                <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {format.ext}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {format.name}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {format.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500">
            Not supported: .ass, .ssa, .sub, and bitmap formats. Those use
            entirely different parsing rules and would require a separate tool.
          </p>
        </section>

        {/* Privacy */}
        <section className="mb-8 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            <LockKeyhole className="size-4 text-purple-600 dark:text-purple-400" />
            Privacy
          </h2>
          <ul className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#161b26] dark:text-slate-400">
            <li>• Files are processed entirely in your browser.</li>
            <li>• No file content is uploaded, logged, or stored.</li>
            <li>• No account, email, or personal information is collected.</li>
            <li>• No tracking pixels or analytics on the tool itself.</li>
            <li>
              • You can verify all of this by inspecting the Network tab in your
              browser&apos;s developer tools.
            </li>
          </ul>
        </section>

        {/* Who it is for */}
        <section className="mb-8 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            <Users className="size-4 text-purple-600 dark:text-purple-400" />
            Who it&apos;s for
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
            <li>
              • <strong className="text-slate-800 dark:text-slate-200">Video editors</strong>{" "}
              who need to quickly sync a downloaded subtitle with their cut.
            </li>
            <li>
              • <strong className="text-slate-800 dark:text-slate-200">Translators</strong>{" "}
              who want to clean up source tracks before working on them.
            </li>
            <li>
              • <strong className="text-slate-800 dark:text-slate-200">Students and researchers</strong>{" "}
              working with bilingual subtitle corpora.
            </li>
            <li>
              • <strong className="text-slate-800 dark:text-slate-200">Home theater users</strong>{" "}
              fighting with subtitles from different releases.
            </li>
            <li>
              • <strong className="text-slate-800 dark:text-slate-200">Web developers</strong>{" "}
              who need SRT → VTT conversion for an HTML5 video player.
            </li>
          </ul>
        </section>

        {/* Limits */}
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            What it doesn&apos;t do
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            It doesn&apos;t translate text. It doesn&apos;t auto-detect the
            offset from a video file — you enter the shift yourself, though the
            live preview makes it fast. It doesn&apos;t burn subtitles into
            video, and it doesn&apos;t handle ASS, SSA, SUB, or bitmap-based
            subtitle formats. If you need any of those, this isn&apos;t the
            right tool.
          </p>
        </section>

        {/* Built with */}
        <section className="mb-8 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            <Code2 className="size-4 text-purple-600 dark:text-purple-400" />
            Built with
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Next.js (App Router), TypeScript, React, Tailwind CSS, and a handful
            of Radix-based UI primitives. No backend. No database. No third-party
            APIs. The parsing, shifting, cleaning, and serialization logic lives
            in a small set of pure functions in{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs dark:bg-slate-800">
              lib/subtitles/
            </code>
            , which means it&apos;s easy to audit, test, or reuse elsewhere.
          </p>
        </section>

        {/* Closing */}
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-[#0f131c]">
          <Heart className="mx-auto mb-2 size-5 text-purple-600 dark:text-purple-400" />
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Built for people who&apos;d rather spend their time editing than
            fighting with subtitle timestamps. No accounts, no upsells, no
            tracking — just the tool and a couple of seconds to get the job done.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            href="/"
            className="font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            ← Back to the tool
          </Link>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <Link
            href="/faq"
            className="font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            Read the FAQ →
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}