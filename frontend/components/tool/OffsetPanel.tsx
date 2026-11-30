"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import type { TimingPart, UseTimingReturn } from "@/hooks/useTiming";

type Props = Pick<
  UseTimingReturn,
  | "fields"
  | "setPart"
  | "direction"
  | "setDirection"
  | "offsetMagnitude"
  | "offsetLabel"
  | "adjust"
  | "applyMagnitude"
  | "applyTo"
  | "setApplyTo"
  | "rangeFrom"
  | "rangeTo"
  | "setRangeFrom"
  | "setRangeTo"
>;

export function OffsetPanel(props: Props) {
  const parts: { key: TimingPart; label: string }[] = [
    { key: "hours", label: "Hours" },
    { key: "minutes", label: "Min" },
    { key: "seconds", label: "Sec" },
    { key: "milliseconds", label: "Ms" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-lg bg-purple-50 px-3 py-2 dark:bg-purple-950/30">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Current offset
        </span>
        <span className="font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
          {props.offsetLabel}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {parts.map((part) => (
          <div key={part.key} className="min-w-0 space-y-1.5">
            <label className="block truncate text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {part.label}
            </label>
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              value={props.fields[part.key]}
              onChange={(event) => props.setPart(part.key, event.target.value)}
              className="h-10 border-slate-300 bg-slate-50 px-1 text-center font-mono text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-[#0f131c] dark:text-white"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          size="sm"
          variant={props.direction === "forward" ? "default" : "outline"}
          onClick={() => props.setDirection("forward")}
          className={
            props.direction === "forward"
              ? "h-9 bg-purple-600 text-xs font-semibold text-white hover:bg-purple-500"
              : "h-9 border-slate-300 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
          }
        >
          Delay (+)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={props.direction === "backward" ? "default" : "outline"}
          onClick={() => props.setDirection("backward")}
          className={
            props.direction === "backward"
              ? "h-9 bg-purple-600 text-xs font-semibold text-white hover:bg-purple-500"
              : "h-9 border-slate-300 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
          }
        >
          Advance (−)
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {[-1000, -100, 100, 1000].map((delta) => (
          <Button
            key={delta}
            type="button"
            size="sm"
            variant="outline"
            onClick={() => props.adjust(delta)}
            className="h-8 border-slate-300 px-0 text-[11px] dark:border-slate-700"
          >
            {delta > 0 ? "+" : "−"}
            {Math.abs(delta) / 1000}s
          </Button>
        ))}
      </div>

      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={60000}
          step={100}
          value={Math.min(props.offsetMagnitude, 60000)}
          onChange={(event) => props.applyMagnitude(Number(event.target.value))}
          aria-label="Quick offset slider"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-purple-600 dark:bg-slate-700"
        />
        <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500">
          <span>0s</span>
          <span>Quick drag (up to 60s)</span>
          <span>60s</span>
        </div>
      </div>

      <Separator className="bg-slate-200 dark:bg-slate-800" />

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-slate-500 dark:text-slate-400">
            Apply to:
          </span>
          <button
            type="button"
            onClick={() => props.setApplyTo("all")}
            className={`font-medium transition-colors ${
              props.applyTo === "all"
                ? "text-purple-600 dark:text-purple-400"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Entire file
          </button>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <button
            type="button"
            onClick={() => props.setApplyTo("range")}
            className={`font-medium transition-colors ${
              props.applyTo === "range"
                ? "text-purple-600 dark:text-purple-400"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Time range
          </button>
        </div>

        {props.applyTo === "range" && (
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-2">
              <Input
                value={props.rangeFrom}
                onChange={(event) => props.setRangeFrom(event.target.value)}
                placeholder="From 00:00:10,000"
                className="h-9 border-slate-300 bg-slate-50 font-mono text-xs dark:border-slate-700 dark:bg-[#0f131c]"
              />
              <Input
                value={props.rangeTo}
                onChange={(event) => props.setRangeTo(event.target.value)}
                placeholder="To 00:05:00,000"
                className="h-9 border-slate-300 bg-slate-50 font-mono text-xs dark:border-slate-700 dark:bg-[#0f131c]"
              />
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Only cues that start inside this range are shifted. Leave a field
              empty to ignore that boundary.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}