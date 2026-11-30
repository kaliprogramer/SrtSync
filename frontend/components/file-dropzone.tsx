"use client"

import { useRef, useState } from "react"
import { UploadCloud, FileText, X, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

interface FileDropzoneProps {
  multiple?: boolean
  maxSizeMB?: number
  onFileSelect?: (file: File | null) => void
  onFilesSelect?: (files: File[]) => void
}

const ALLOWED_EXTENSIONS = ["srt", "vtt"]

export function FileDropzone({
  multiple = false,
  maxSizeMB = 5,
  onFileSelect,
  onFilesSelect,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState("")

  const maxBytes = maxSizeMB * 1024 * 1024

  const notifyParent = (nextFiles: File[]) => {
    onFilesSelect?.(nextFiles)
    onFileSelect?.(nextFiles[0] ?? null)
  }

  const handleFiles = (incoming?: FileList | File[] | null) => {
    if (!incoming) return
    const candidateList = Array.from(incoming)
    if (candidateList.length === 0) return

    const validFiles: File[] = []
    let validationMessage = ""

    for (const candidate of candidateList) {
      const ext = candidate.name.split(".").pop()?.toLowerCase() ?? ""
      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        validationMessage = "Only .SRT and .VTT subtitle files are supported."
        continue
      }
      if (candidate.size > maxBytes) {
        validationMessage = `Each file must be smaller than ${maxSizeMB} MB.`
        continue
      }
      validFiles.push(candidate)
    }

    if (validationMessage && validFiles.length === 0) {
      setError(validationMessage)
      return
    }

    setError(validationMessage)

    const base = multiple ? files : []
    const existingKeys = new Set(
      base.map((f) => `${f.name}-${f.size}-${f.lastModified}`)
    )
    const dedupedNew = validFiles.filter(
      (f) => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`)
    )
    const next = multiple ? [...base, ...dedupedNew] : validFiles.slice(0, 1)

    setFiles(next)
    notifyParent(next)

    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  const removeFileAt = (index: number) => {
    const next = files.filter((_, i) => i !== index)
    setFiles(next)
    notifyParent(next)
    setError("")
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  const clearAll = () => {
    setFiles([])
    setError("")
    notifyParent([])
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  return (
    <div className="w-full space-y-3">
      {/* Dropzone Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed text-center transition-colors ${
          files.length > 0
            ? "min-h-28 p-4 sm:min-h-36 sm:p-5"
            : "min-h-44 p-5 sm:min-h-60 sm:p-8"
        } ${
          isDragging
            ? "border-purple-600 bg-purple-500/10 dark:border-purple-400 dark:bg-purple-500/15"
            : "border-slate-300 bg-slate-50/60 hover:border-purple-500 hover:bg-purple-50/40 dark:border-slate-700 dark:bg-[#0f131c]/60 dark:hover:border-purple-500/70 dark:hover:bg-slate-800/40"
        }`}
      >
        <div className="mb-2.5 flex size-11 items-center justify-center rounded-full bg-purple-600/10 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400 sm:mb-4 sm:size-14">
          <UploadCloud className="size-5 sm:size-7" />
        </div>

        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
          {multiple
            ? files.length > 0
              ? "Drop more subtitle files or click to add"
              : "Drag and drop your subtitle files"
            : "Drag and drop your subtitle file"}
        </h3>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:mt-2 sm:text-sm">
          Or tap to browse from your device
        </p>

        <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400 sm:mt-4 sm:text-xs">
          Supported: SRT, VTT · Max {maxSizeMB} MB per file
          {multiple ? " · Multiple files allowed" : ""}
        </p>

        <Button
          type="button"
          className="pointer-events-none mt-3.5 bg-purple-600 text-white hover:bg-purple-500 sm:mt-5"
        >
          <Plus className="mr-1.5 size-4" />
          {multiple && files.length > 0 ? "Add more files" : "Choose file(s)"}
        </Button>

        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept=".srt,.vtt,text/vtt,application/x-subrip"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {multiple && files.length > 1 && (
            <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{files.length} files selected</span>
              <button
                type="button"
                onClick={clearAll}
                className="text-red-600 hover:underline dark:text-red-400"
              >
                Remove all
              </button>
            </div>
          )}

          <div className="max-h-48 space-y-2 overflow-y-auto pr-0.5">
            {files.map((item, idx) => (
              <div
                key={`${item.name}-${item.size}-${item.lastModified}-${idx}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-[#161b26] sm:p-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-purple-600/10 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400 sm:size-10">
                    <FileText className="size-4 sm:size-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-900 dark:text-slate-100 sm:text-sm">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {(item.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFileAt(idx)}
                  aria-label={`Remove ${item.name}`}
                  className="size-8 shrink-0 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="text-xs font-medium text-red-600 dark:text-red-400 sm:text-sm">
          {error}
        </p>
      )}
    </div>
  )
}