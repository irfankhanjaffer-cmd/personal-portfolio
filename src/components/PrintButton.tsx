"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F4F2ED] transition-colors hover:bg-[#2F4BFF]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
}
