"use client";

import { useRef, useState } from "react";
import { Navbar } from "@/components/main/Navbar";
import { DesktopToolLayout } from "@/components/layout/DesktopToolLayout";
import {
  MobileToolLayout,
  type MobileTab,
} from "@/components/layout/MobileToolLayout";
import { useSubtitleFiles } from "@/hooks/useSubtitleFiles";
import { useTiming } from "@/hooks/useTiming";
import { useSubtitleProcessor } from "@/hooks/useSubtitleProcessor";
import { useSubtitlePreview } from "@/hooks/useSubtitlePreview";
import {
  DEFAULT_CLEAN_OPTIONS,
  type CleanOptions,
  type SubFormat,
} from "@/lib/subtitles";
import { ExplainerContent } from "@/components/layout/ExplainerContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
export default function Home() {
  const files = useSubtitleFiles();
  const timing = useTiming();
  const processor = useSubtitleProcessor();
  const preview = useSubtitlePreview({
    activeFile: files.activeFile,
    offsetMs: timing.offsetMs,
    applyTo: timing.applyTo,
    rangeFrom: timing.rangeFrom,
    rangeTo: timing.rangeTo,
  });

  const [mobileTab, setMobileTab] = useState<MobileTab>("timing");
  const [enableMerge, setEnableMerge] = useState(false);
  const [enableClean, setEnableClean] = useState(true);
  const [cleanOptions, setCleanOptions] = useState<CleanOptions>(
    DEFAULT_CLEAN_OPTIONS,
  );
  const [enableConvert, setEnableConvert] = useState(false);
  const [targetFormat, setTargetFormat] = useState<SubFormat>("srt");

  const secondaryInputRef = useRef<HTMLInputElement>(null);

  const handleProcess = () =>
    processor.process({
      selectedFiles: files.selectedFiles,
      secondaryFiles: files.secondaryFiles,
      offsetMs: timing.offsetMs,
      applyTo: timing.applyTo,
      rangeFrom: timing.rangeFrom,
      rangeTo: timing.rangeTo,
      enableMerge,
      enableClean,
      cleanOptions,
      enableConvert,
      targetFormat,
    });

  const handleCleanOption = (key: keyof CleanOptions, value: boolean) =>
    setCleanOptions((prev) => ({ ...prev, [key]: value }));

  const sharedTimingProps = {
    fields: timing.fields,
    setPart: timing.setPart,
    direction: timing.direction,
    setDirection: timing.setDirection,
    offsetMagnitude: timing.offsetMagnitude,
    offsetLabel: timing.offsetLabel,
    adjust: timing.adjust,
    applyMagnitude: timing.applyMagnitude,
    applyTo: timing.applyTo,
    setApplyTo: timing.setApplyTo,
    rangeFrom: timing.rangeFrom,
    rangeTo: timing.rangeTo,
    setRangeFrom: timing.setRangeFrom,
    setRangeTo: timing.setRangeTo,
  };

  const sharedMergerProps = {
    enabled: enableMerge,
    onEnabledChange: setEnableMerge,
    files: files.secondaryFiles,
    onAddFiles: () => secondaryInputRef.current?.click(),
    onRemoveFile: files.removeSecondaryFile,
    hasPrimaryFiles: files.selectedFiles.length > 0,
  };

  const sharedQueueProps = {
    files: files.selectedFiles,
    activeIndex: files.activeIndex,
    onSelect: files.setActiveIndex,
    onRemove: files.removePrimaryFile,
    onClear: files.clearPrimaryFiles,
  };

  const sharedPreviewProps = {
    fileName: files.activeFile?.name ?? null,
    cues: preview.cues,
    total: preview.total,
    loading: preview.loading,
    error: preview.error,
    offsetLabel: timing.offsetLabel,
  };

  const sharedStatus = {
    error: files.error ?? processor.error,
    success: processor.success,
  };

  const fileLabel =
    files.selectedFiles.length > 1
      ? `Process & download ${files.selectedFiles.length} files`
      : "Process & download";

  return (
    <div className="min-h-screen text-slate-900 transition-colors duration-200 dark:text-slate-100">
      <Navbar />

      <MobileToolLayout
        onPrimaryFiles={files.addPrimaryFiles}
        queue={sharedQueueProps}
        tab={mobileTab}
        onTabChange={setMobileTab}
        timing={sharedTimingProps}
        merger={sharedMergerProps}
        cleaner={{
          enabled: enableClean,
          onEnabledChange: setEnableClean,
          options: cleanOptions,
          onOptionChange: handleCleanOption,
        }}
        converter={{
          enabled: enableConvert,
          onEnabledChange: setEnableConvert,
          format: targetFormat,
          onFormatChange: setTargetFormat,
        }}
        preview={sharedPreviewProps}
        status={sharedStatus}
        process={{
          onClick: handleProcess,
          processing: processor.processing,
          fileCount: files.selectedFiles.length,
        }}
      />

      <DesktopToolLayout
        onPrimaryFiles={files.addPrimaryFiles}
        queue={sharedQueueProps}
        timing={sharedTimingProps}
        merger={sharedMergerProps}
        cleaner={{
          enabled: enableClean,
          onEnabledChange: setEnableClean,
          options: cleanOptions,
          onOptionChange: handleCleanOption,
        }}
        converter={{
          enabled: enableConvert,
          onEnabledChange: setEnableConvert,
          format: targetFormat,
          onFormatChange: setTargetFormat,
        }}
        preview={sharedPreviewProps}
        status={sharedStatus}
        process={{
          onClick: handleProcess,
          processing: processor.processing,
          fileCount: files.selectedFiles.length,
          label: fileLabel,
        }}
        offsetLabel={timing.offsetLabel}
      />
      {/* Below-page content — visible at every breakpoint */}
      <ExplainerContent />
      <SiteFooter />

      <input
        ref={secondaryInputRef}
        type="file"
        multiple
        accept=".srt,.vtt"
        className="hidden"
        onChange={(event) => {
          files.addSecondaryFiles(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}
