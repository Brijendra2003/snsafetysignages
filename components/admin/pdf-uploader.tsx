"use client";

import { ExternalLink, FileText, FileUp, LoaderCircle, Trash2 } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { uploadToCloudinary } from "@/lib/cloudinary-upload";

// Cloudinary's free plan caps raw files at 10 MB.
const MAX_BYTES = 10 * 1024 * 1024;

function fileName(url: string) {
  try {
    return decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "document.pdf");
  } catch {
    return url;
  }
}

/**
 * Uploads a single PDF to Cloudinary (as a raw file) and keeps its URL in a hidden
 * `name` input, so the surrounding form saves it like any other field.
 */
export function PdfUploader({
  name,
  defaultValue,
  folder,
  emptyLabel = "Upload PDF",
  hint,
}: {
  name: string;
  defaultValue: string | null | undefined;
  folder: string;
  emptyLabel?: string;
  hint?: ReactNode;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please choose a PDF file.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`${file.name} is larger than 10 MB. Compress the PDF and try again.`);
      return;
    }
    setBusy(true);
    try {
      setUrl(await uploadToCloudinary(file, folder, "raw"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="flex items-center gap-3 rounded-xl bg-ink-50 p-3 ring-1 ring-ink-200">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-600">
            <FileText className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink-900">{fileName(url)}</span>
            <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:underline">
              Open <ExternalLink className="size-3" />
            </a>
          </span>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 ring-1 ring-ink-200 hover:bg-white disabled:opacity-60"
          >
            {busy ? <LoaderCircle className="size-4 animate-spin" /> : "Replace"}
          </button>
          <button
            type="button"
            onClick={() => setUrl("")}
            aria-label="Remove PDF"
            className="grid size-9 cursor-pointer place-items-center rounded-lg text-ink-400 ring-1 ring-ink-200 hover:text-accent-700"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFile(e.dataTransfer.files[0]);
          }}
          disabled={busy}
          className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-300 px-4 py-6 text-ink-500 transition hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 disabled:cursor-wait"
        >
          {busy ? <LoaderCircle className="size-6 animate-spin" /> : <FileUp className="size-6" />}
          <span className="text-sm font-semibold">{busy ? "Uploading…" : emptyLabel}</span>
          <span className="text-xs">Click or drop a file here</span>
        </button>
      )}

      <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />

      {error && <p className="mt-2 text-xs font-medium text-accent-700">{error}</p>}
      <p className="mt-1.5 text-xs text-ink-500">PDF up to 10 MB.{hint ? <> {hint}</> : null}</p>
    </div>
  );
}
