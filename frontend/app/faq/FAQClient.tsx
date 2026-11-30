
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
} from "lucide-react";

import { Navbar } from "@/components/main/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

type FaqCategory =
  | "Timing"
  | "Merging"
  | "Cleaning"
  | "Formats"
  | "Privacy";

type FaqItem = {
  question: string;
  answer: string;
  category: FaqCategory;
};

const FAQ: FaqItem[] = [
  {
    category: "Timing",
    question: "How do I fix subtitles that are out of sync?",
    answer:
      "Upload your subtitle file, then use the Timing Shifter. If the subtitles appear too early, delay them by adding time (Shift Forward / Delay +). If they appear too late, advance them by removing time (Shift Backward / Advance −). The live preview updates instantly, so you can nudge the offset until the first cue lines up with the first line of dialogue, then download.",
  },
  {
    category: "Timing",
    question: "What do 'Delay' and 'Advance' mean?",
    answer:
      "Delay (+) pushes every subtitle cue later in the video — useful when the text is appearing before the actor speaks. Advance (−) pulls every cue earlier — useful when the text appears after the actor already spoke. You can shift by hours, minutes, seconds, and milliseconds, or use the quick buttons (±0.1s, ±1s) and the slider.",
  },
  {
    category: "Timing",
    question: "Can I shift only part of a subtitle file?",
    answer:
      "Yes. Under the Timing panel, switch 'Apply to' from Entire file to Time range, then enter a start time and end time in the format HH:MM:SS,mmm. Only cues whose start time falls inside that range are shifted. Everything else stays untouched. Leave one field empty to ignore that boundary.",
  },
  {
    category: "Timing",
    question: "Why does the preview show different times than the original file?",
    answer:
      "The preview always shows the file with your current offset applied — so a cue originally at 00:01:23 with a +1s offset displays as 00:01:24. This is intentional: you're previewing the output, not the input. Set the offset back to zero and the preview will match the original file.",
  },
  {
    category: "Timing",
    question: "How accurate is the timing shift?",
    answer:
      "Millisecond-accurate. All timing is stored as integer milliseconds internally, and exports preserve the exact offset you set. A shift of +00:00:01.500 will move every affected cue by exactly 1500 ms.",
  },
  {
    category: "Merging",
    question: "What does the Merger actually do?",
    answer:
      "It combines cues from one or more secondary files into your primary file. If you upload one primary English track and add a Spanish track as secondary, the output file contains both English and Spanish cues, all sorted by time. Every uploaded primary file gets the same secondary cues merged in on export.",
  },
  {
    category: "Merging",
    question: "Will overlapping cues from two files cause problems?",
    answer:
      "Not by default — the merger simply combines all cues and sorts them. If two cues from different files occupy the same time window, both are kept. If you want to trim overlaps so only one cue is visible at a time, enable the Cleaner with 'Fix overlapping timestamps' turned on. It will shorten any cue that runs into the next one.",
  },
  {
    category: "Merging",
    question: "Does the merged file keep language tags or styling?",
    answer:
      "Not by default. SRT and VTT have no reliable language metadata at the file level. If you want to preserve a per-cue label like [EN] or [ES], you'd need to prefix your source cues before uploading. The Cleaner's styling option will strip any HTML or font tags from the merged output if you leave it enabled.",
  },
  {
    category: "Cleaning",
    question: "What are SDH tags and why remove them?",
    answer:
      "SDH stands for Subtitles for the Deaf and Hard of Hearing. These tracks include non-dialogue audio descriptions like [door slams], (laughs), ♪ music ♪, and speaker labels. They're essential for accessibility but noisy for re-encoding, translation, or study. Turning on 'Remove SDH tags' strips bracketed, parenthetical, and music-note content from each cue.",
  },
  {
    category: "Cleaning",
    question: "What does 'Strip styling & HTML tags' remove?",
    answer:
      'It removes inline HTML tags like <i>, <b>, <u>, <font color="...">, and ASS/SSA override blocks like {\\an8} or {\\pos(..)}. The text content is preserved — only the formatting markup is deleted. Useful when exporting to a plain-text pipeline or when your target player renders the tags poorly.',
  },
  {
    category: "Cleaning",
    question: "How does 'Fix overlapping timestamps' work?",
    answer:
      "Subtitles are supposed to appear one at a time. If a cue's end time runs past the next cue's start time, both end up on screen at once. This option trims the earlier cue's end time to match the next cue's start time. Cues that become zero-length after trimming are removed. The result is a clean, non-overlapping sequence.",
  },
  {
    category: "Cleaning",
    question: "What does 'Remove empty subtitle lines' do?",
    answer:
      "After SDH and styling removal, some cues may become entirely blank (e.g. a cue that only contained [door slams]). Leaving them in produces empty flashes of subtitle on screen. This option removes any cue whose text is empty after cleaning. It is enabled by default when the Cleaner is on.",
  },
  {
    category: "Formats",
    question: "What is the difference between SRT and VTT?",
    answer:
      "SRT (SubRip) is the classic desktop subtitle format — simple, widely supported, uses a comma for the millisecond separator (00:01:23,450). VTT (WebVTT) is the web standard, required by the HTML5 <track> element and most browser players, uses a dot (00:01:23.450), and starts with a WEBVTT header line. The two are nearly identical in structure but not interchangeable in players.",
  },
  {
    category: "Formats",
    question: "Which format should I export?",
    answer:
      "Use SRT for VLC, MPV, Kodi, Plex, DaVinci Resolve, Premiere Pro, or any desktop workflow. Use VTT for a website, HTML5 <video>, HLS/DASH streaming, or a player embedded in a browser. If your player accepts both, SRT is the safer default.",
  },
  {
    category: "Formats",
    question: "Can I convert between SRT and VTT?",
    answer:
      "Yes. Enable the Format Converter, choose .srt or .vtt, and click Process & download. Each file is re-serialized in the chosen format, including the WEBVTT header for VTT output and the correct millisecond separator for each. The input format doesn't matter — the tool accepts both and converts either way.",
  },
  {
    category: "Formats",
    question: "Does the tool support .ass, .ssa, or .sub files?",
    answer:
      "No. Only .srt and .vtt are supported. ASS/SSA and SUB are different container formats with different parsing rules and (in ASS's case) far more complex styling and positioning data. Adding them is a separate project, not an extension of the current parser.",
  },
  {
    category: "Privacy",
    question: "Are my subtitle files uploaded to a server?",
    answer:
      "No. Files are read, processed, and written entirely in your browser using the File API and Blob API. Nothing is uploaded, logged, or stored anywhere. You can verify this by opening your browser's Network tab — you'll see no outbound requests during processing. If you turn off your internet connection after the page loads, the tool still works.",
  },
  {
    category: "Privacy",
    question: "Do I need an account?",
    answer:
      "No account, no sign-up, no email. The tool is usable immediately after the page loads. There's nothing to log in to and no user data stored anywhere.",
  },
  {
    category: "Privacy",
    question: "Is there a file size limit?",
    answer:
      "There is no artificial limit. The practical ceiling is how much memory your browser can allocate — for typical subtitle files (a few KB to a few hundred KB), there's no issue. Very large files (tens of MB) may slow down the preview, but processing will still work.",
  },
  {
    category: "Privacy",
    question: "Can I use this tool offline?",
    answer:
      "Once the page has loaded, yes. Because processing happens entirely client-side, disconnecting from the internet doesn't break any feature. Reloading the page offline would fail unless you have the site cached, but the loaded page itself is fully functional.",
  },
];

const CATEGORIES: FaqCategory[] = [
  "Timing",
  "Merging",
  "Cleaning",
  "Formats",
  "Privacy",
];

export default function FAQClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return FAQ.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesQuery =
        q === "" ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950/50">
            <HelpCircle className="size-5 text-purple-600 dark:text-purple-400" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Frequently asked questions
          </h1>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Everything about subtitle timing, merging, cleaning, formats, and
            privacy — answered briefly.
          </p>
        </header>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions…"
            className="h-10 pl-9 text-sm"
            aria-label="Search FAQ"
          />
        </div>

        {/* Category tabs */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {(["All", ...CATEGORIES] as const).map((cat) => {
            const isActive = category === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-purple-600 bg-purple-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#161b26] dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* FAQ Items */}
        {filtered.length === 0 ? (
          <Card className="border-slate-200 bg-white dark:border-slate-800 dark:bg-[#161b26]">
            <CardContent className="p-8 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No questions match your search. Try a different keyword or
                category.
              </p>
            </CardContent>
          </Card>
        ) : (
          <ul className="space-y-2">
            {filtered.map((item) => {
              const itemIndex = FAQ.indexOf(item);
              const isOpen = openIndex === itemIndex;

              return (
                <li
                  key={item.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#161b26]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : itemIndex)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-3 px-4 py-3 text-left"
                  >
                    <span className="mt-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {item.category}
                    </span>

                    <span className="flex-1 text-sm font-medium text-slate-900 dark:text-white">
                      {item.question}
                    </span>

                    {isOpen ? (
                      <ChevronUp className="mt-0.5 size-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown className="mt-0.5 size-4 shrink-0 text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-200 px-4 py-3 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                      {item.answer}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {/* Back link */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="text-sm font-medium text-purple-600 hover:underline dark:text-purple-400"
          >
            ← Back to the subtitle tool
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
