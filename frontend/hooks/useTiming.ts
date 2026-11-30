"use client";

import { useCallback, useMemo, useState } from "react";
import { MAX_OFFSET_MS, formatOffset, type ApplyScope } from "@/lib/subtitles";

export type TimingPart = "hours" | "minutes" | "seconds" | "milliseconds";

export type TimingFields = {
  hours: string;
  minutes: string;
  seconds: string;
  milliseconds: string;
};

const INITIAL_FIELDS: TimingFields = {
  hours: "0",
  minutes: "0",
  seconds: "0",
  milliseconds: "0",
};

const PART_MAX: Record<TimingPart, number> = {
  hours: 99,
  minutes: 59,
  seconds: 59,
  milliseconds: 999,
};

export function useTiming() {
  const [fields, setFields] = useState<TimingFields>(INITIAL_FIELDS);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [applyTo, setApplyTo] = useState<ApplyScope>("all");
  const [rangeFrom, setRangeFrom] = useState("");
  const [rangeTo, setRangeTo] = useState("");

  const offsetMagnitude =
    Number(fields.hours || 0) * 3600000 +
    Number(fields.minutes || 0) * 60000 +
    Number(fields.seconds || 0) * 1000 +
    Number(fields.milliseconds || 0);

  const offsetMs = direction === "forward" ? offsetMagnitude : -offsetMagnitude;
  const offsetLabel = useMemo(() => formatOffset(offsetMs), [offsetMs]);

  const applyMagnitude = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(value, MAX_OFFSET_MS));
    setFields({
      hours: String(Math.floor(clamped / 3600000)),
      minutes: String(Math.floor((clamped % 3600000) / 60000)),
      seconds: String(Math.floor((clamped % 60000) / 1000)),
      milliseconds: String(clamped % 1000),
    });
  }, []);

  const adjust = useCallback(
    (deltaMs: number) => {
      const nextSigned = offsetMs + deltaMs;
      setDirection(nextSigned >= 0 ? "forward" : "backward");
      applyMagnitude(Math.abs(nextSigned));
    },
    [offsetMs, applyMagnitude],
  );

  const setPart = useCallback((part: TimingPart, raw: string) => {
    const digits = raw.replace(/[^\d]/g, "").slice(0, 3);
    const value = digits === "" ? "0" : String(Math.min(PART_MAX[part], Number(digits)));
    setFields((previous) => ({ ...previous, [part]: value }));
  }, []);

  return {
    fields,
    direction,
    setDirection,
    applyTo,
    setApplyTo,
    rangeFrom,
    rangeTo,
    setRangeFrom,
    setRangeTo,
    offsetMagnitude,
    offsetMs,
    offsetLabel,
    applyMagnitude,
    adjust,
    setPart,
  };
}

export type UseTimingReturn = ReturnType<typeof useTiming>;