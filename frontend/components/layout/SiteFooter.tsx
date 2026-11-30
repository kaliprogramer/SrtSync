"use client";

import { LockKeyhole, Code2, Mail } from "lucide-react";

type FooterLink = { label: string; href: string };

const TOOLS: FooterLink[] = [
  { label: "Timing Shifter", href: "#about-heading" },
  { label: "Subtitle Merger", href: "#about-heading" },
  { label: "Subtitle Cleaner", href: "#about-heading" },
  { label: "SRT ⇄ VTT Converter", href: "#about-heading" },
];

const FORMATS: FooterLink[] = [
  { label: "SRT (SubRip)", href: "#about-heading" },
  { label: "VTT (WebVTT)", href: "#about-heading" },
];

const RESOURCES: FooterLink[] = [
  { label: "How it works", href: "#about-heading" },
  { label: "Privacy", href: "#about-heading" },
  { label: "FAQ", href: "#about-heading" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0f131c]">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-6 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600">
                <span className="text-sm font-bold text-white">S</span>
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Subtitle Toolkit
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Free browser-based tools for editing .srt and .vtt subtitle files.
              Shift timing, merge tracks, clean formatting, and convert formats
              — all without uploading anything.
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-500">
              <LockKeyhole className="size-3" />
              100% client-side · No uploads · No account
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Tools
            </h4>
            <ul className="space-y-2">
              {TOOLS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs text-slate-600 transition-colors hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Formats & resources */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-1">
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Formats
              </h4>
              <ul className="space-y-2">
                {FORMATS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-slate-600 transition-colors hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Resources
              </h4>
              <ul className="space-y-2">
                {RESOURCES.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-slate-600 transition-colors hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@example.com"
                  className="flex items-center gap-1.5 text-xs text-slate-600 transition-colors hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
                >
                  <Mail className="size-3" />
                  hello@example.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-600 transition-colors hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400"
                >
                  <Code2 className="size-3" />
                  Source on GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-center text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-500 sm:flex-row sm:text-left">
          <p>
            © 2026 Subtitle Toolkit. Built for editors,
            translators, and anyone tired of out-of-sync subtitles.
          </p>
          <p>
            Made with care · Not affiliated with any video platform or studio
          </p>
        </div>
      </div>
    </footer>
  );
} 