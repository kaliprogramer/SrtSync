
import type { Metadata } from "next";
import FAQClient from "./FAQClient";

export const metadata: Metadata = {
  title: "Subtitle Toolkit FAQ: SRT, VTT, Timing & Editing",

  description:
    "Learn how to edit SRT and VTT subtitles, fix subtitle synchronization, merge tracks, clean SDH tags, convert formats, and protect your privacy with our free browser-based subtitle editor.",

  alternates: {
    canonical: "/faq",
  },

  openGraph: {
    title: "Subtitle Toolkit FAQ | SRT & VTT Help",
    description:
      "Find answers about subtitle editing, synchronization, merging, cleaning, SRT and VTT conversion, and private browser-based processing.",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Subtitle Toolkit FAQ",
    description:
      "Get help with SRT and VTT editing, timing, merging, cleaning, and conversion.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function FaqPage() {
  return <FAQClient />;
}
