"use client";

import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";

export function ContactBlock() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      window.location.href = `mailto:${PORTFOLIO.email}`;
    }
  };

  return (
    <div className="rounded-xl border border-[#1e2633] bg-[#10141b] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#141923] border-b border-[#1e2633] font-mono text-xs text-[#8b949e]">
        <span>contact.sh</span>
        <span className="text-[#3fb950]">ready</span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <p className="text-[#8b949e] text-sm sm:text-base leading-relaxed max-w-2xl">
          Interested in collaborating on systems engineering, AI inference
          infrastructure, or developer tools? Drop an email or reach out on
          GitHub.
        </p>

        {/* Copyable terminal command row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-[#0a0c10] border border-[#1e2633] px-4 py-3 font-mono text-sm">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-[#3fb950] select-none">$</span>
            <span className="text-[#8b949e]">echo</span>
            <span className="text-[#e6edf3]">&quot;{PORTFOLIO.email}&quot;</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-md text-xs font-mono bg-[#141923] border border-[#1e2633] text-[#e6edf3] hover:border-[#3fb950]/50 hover:text-[#3fb950] transition-colors cursor-pointer"
            >
              {copied ? "✓ copied" : "copy email"}
            </button>
            <a
              href={`mailto:${PORTFOLIO.email}`}
              className="px-3 py-1.5 rounded-md text-xs font-mono bg-[#3fb950]/15 border border-[#3fb950]/40 text-[#3fb950] hover:bg-[#3fb950]/25 transition-colors"
            >
              send mail →
            </a>
          </div>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap gap-3 pt-1">
          {PORTFOLIO.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#1e2633] bg-[#0d1117] hover:border-[#58a6ff]/50 transition-colors font-mono text-xs"
            >
              <span className="text-[#6e7681]">./{social.label}</span>
              <span className="text-[#e6edf3] group-hover:text-[#58a6ff] transition-colors">
                {social.handle}
              </span>
              <span className="text-[#6e7681] group-hover:text-[#58a6ff] group-hover:translate-x-0.5 transition-all">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
