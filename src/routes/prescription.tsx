import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, FileText, ImageIcon } from "lucide-react";
import { useRef, useState } from "react";
import { AppBar, Screen } from "@/components/app-bar";
import { PrescriptionFileArt } from "@/components/illustrations";

export const Route = createFileRoute("/prescription")({
  head: () => ({
    meta: [
      { title: "Upload prescription — MediOrder" },
      {
        name: "description",
        content: "Attach a prescription image or PDF before placing your medicine order.",
      },
      { property: "og:title", content: "Upload prescription — MediOrder" },
      {
        property: "og:description",
        content: "Attach a prescription image or PDF before placing your medicine order.",
      },
    ],
  }),
  component: PrescriptionScreen,
});

function PrescriptionScreen() {
  const navigate = useNavigate();
  const [fileName, setFileName] = useState<string | null>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const pdfInput = useRef<HTMLInputElement>(null);

  return (
    <>
      <AppBar title="Upload Prescription" />
      <Screen className="space-y-4">
        <div
          className="flex h-[220px] flex-col items-center justify-center gap-3 rounded-card border-2 border-dashed px-6 text-center"
          style={{
            borderColor: "color-mix(in oklab, var(--primary-400) 40%, transparent)",
            backgroundColor: "color-mix(in oklab, var(--primary-50) 40%, transparent)",
          }}
        >
          <PrescriptionFileArt className="size-16 text-primary-400" />
          <p className="font-display text-[15px] font-semibold text-text">
            Drag & drop or upload prescription
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => imageInput.current?.click()}
            className="press flex h-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface text-[14px] font-semibold text-primary-900"
          >
            <ImageIcon size={18} strokeWidth={1.75} /> Upload image
          </button>
          <button
            type="button"
            onClick={() => pdfInput.current?.click()}
            className="press flex h-11 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface text-[14px] font-semibold text-primary-900"
          >
            <FileText size={18} strokeWidth={1.75} /> Upload PDF
          </button>
        </div>

        <input
          ref={imageInput}
          type="file"
          accept="image/*"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
        />
        <input
          ref={pdfInput}
          type="file"
          accept="application/pdf"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
        />

        {fileName && (
          <div
            className="flex items-center gap-3 rounded-card border border-border bg-surface p-4"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-tint-mint text-success">
              <Check size={20} strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-medium text-text">Prescription uploaded</p>
              <p className="truncate text-[12px] text-text-muted">{fileName}</p>
            </div>
            <button
              type="button"
              onClick={() => setFileName(null)}
              className="press px-2 text-[13px] font-semibold text-primary-700"
            >
              Remove
            </button>
          </div>
        )}
      </Screen>

      <div className="shrink-0 space-y-2 px-4 pt-2 pb-5">
        <button
          type="button"
          onClick={() => navigate({ to: "/checkout" })}
          className="press block w-full text-center text-[13px] font-medium text-primary-700"
        >
          Skip — no prescription needed
        </button>
        <button
          type="button"
          onClick={() => navigate({ to: "/checkout" })}
          className="press flex h-[52px] w-full items-center justify-center rounded-btn bg-primary-900 text-[15px] font-semibold text-white"
        >
          Continue
        </button>
      </div>
    </>
  );
}
