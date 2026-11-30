"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import type { CleanOptions } from "@/lib/subtitles";

type Props = {
  idPrefix: string;
  enabled: boolean;
  onEnabledChange: (value: boolean) => void;
  options: CleanOptions;
  onOptionChange: (key: keyof CleanOptions, value: boolean) => void;
};

export function CleanerPanel(props: Props) {
  const rows: { key: keyof CleanOptions; label: string; hint: string }[] = [
    {
      key: "sdh",
      label: "Remove SDH / hearing-impaired tags",
      hint: "[door slams]  (laughs)  ♪ music ♪",
    },
    {
      key: "styling",
      label: "Strip styling & HTML tags",
      hint: "<i>  <b>  {\\an8}",
    },
    {
      key: "overlap",
      label: "Fix overlapping timestamps",
      hint: "A cue that runs into the next one gets trimmed",
    },
    {
      key: "empty",
      label: "Remove empty subtitle lines",
      hint: "Drops cues that are blank after cleaning",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            Clean subtitles
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Strip noise and formatting from the cue text.
          </p>
        </div>
        <Switch
          checked={props.enabled}
          onCheckedChange={props.onEnabledChange}
          aria-label="Enable subtitle cleaner"
        />
      </div>

      <div
        className={`space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#191e2b] ${
          props.enabled ? "" : "opacity-50"
        }`}
      >
        {rows.map((row) => (
          <label
            key={row.key}
            htmlFor={`${props.idPrefix}-${row.key}`}
            className={`flex items-start justify-between gap-3 ${
              props.enabled ? "cursor-pointer" : "cursor-not-allowed"
            }`}
          >
            <span>
              <span className="block text-xs font-medium text-slate-700 dark:text-slate-200">
                {row.label}
              </span>
              <span className="block font-mono text-[10px] text-slate-500 dark:text-slate-400">
                {row.hint}
              </span>
            </span>
            <Checkbox
              id={`${props.idPrefix}-${row.key}`}
              checked={props.options[row.key]}
              disabled={!props.enabled}
              onCheckedChange={(value) =>
                props.onOptionChange(row.key, value === true)
              }
            />
          </label>
        ))}
      </div>
    </div>
  );
}