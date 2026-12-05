"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { PORTFOLIO } from "@/data/portfolio";

interface TerminalEntry {
  id: number;
  command: string;
  output: TerminalLine[];
}

interface TerminalLine {
  text: string;
  tone?: "default" | "muted" | "green" | "blue" | "amber" | "error";
  href?: string;
}

const QUICK_COMMANDS = [
  "help",
  "neofetch",
  "ls projects",
  "cat skills.json",
  "cat contact.txt",
  "clear",
];

const KNOWN_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "ls",
  "ls projects",
  "cat about.md",
  "cat skills.json",
  "cat contact.txt",
  "open github",
  "open llm-d-router",
  "open tab-cast",
  "uname -a",
  "date",
  "clear",
];

function buildCommandOutput(raw: string): TerminalLine[] | "CLEAR" {
  const cmd = raw.trim();
  const lower = cmd.toLowerCase();

  if (lower === "clear") return "CLEAR";

  if (lower === "help") {
    return [
      { text: "Available commands:", tone: "blue" },
      { text: "  whoami               Profile summary & current focus" },
      { text: "  neofetch             System & engineer spec card" },
      { text: "  ls projects          List featured repositories" },
      { text: "  cat about.md         Read short engineering bio" },
      { text: "  cat skills.json      Dump technical stack as JSON" },
      { text: "  cat contact.txt      Email & social links" },
      { text: "  open <target>        Open github, llm-d-router, or tab-cast" },
      { text: "  clear                Clear terminal scrollback" },
    ];
  }

  if (lower === "whoami") {
    return [
      { text: `${PORTFOLIO.name} (${PORTFOLIO.handle})`, tone: "green" },
      { text: `role     :: ${PORTFOLIO.role}` },
      { text: `location :: ${PORTFOLIO.location}` },
      { text: `focus    :: ${PORTFOLIO.headline}` },
      { text: `status   :: ${PORTFOLIO.status}`, tone: "blue" },
    ];
  }

  if (lower === "neofetch") {
    return [
      { text: `  ╭──────────────────────╮   ${PORTFOLIO.handle}@${PORTFOLIO.domain}`, tone: "green" },
      { text: `  │  >_  SRITAM BEHERA   │   ─────────────────────────────`, tone: "green" },
      { text: `  │  systems // ai // os │   Role:     ${PORTFOLIO.role}` },
      { text: `  ╰──────────────────────╯   Host:     GitHub Pages + Cloudflare DNS` },
      { text: `                             Langs:    ${PORTFOLIO.stack.languages.join(", ")}` },
      { text: `                             Location: ${PORTFOLIO.location}` },
      { text: `                             GitHub:   github.com/${PORTFOLIO.handle}`, tone: "blue", href: PORTFOLIO.github },
    ];
  }

  if (lower === "ls" || lower === "ls -la") {
    return [
      { text: "drwxr-xr-x  projects/", tone: "blue" },
      { text: "-rw-r--r--  about.md" },
      { text: "-rw-r--r--  skills.json" },
      { text: "-rw-r--r--  contact.txt" },
      { text: "-rwxr-xr-x  deploy.sh", tone: "green" },
    ];
  }

  if (lower === "ls projects" || lower === "ls projects/") {
    return PORTFOLIO.projects.map((p) => ({
      text: `${p.name.padEnd(20, " ")} [${p.language.padEnd(5, " ")}]  ${p.summary.slice(0, 64)}...`,
      tone: "blue",
      href: p.url,
    }));
  }

  if (lower === "cat about.md") {
    return PORTFOLIO.about.map((paragraph) => ({ text: paragraph }));
  }

  if (lower === "cat skills.json") {
    const jsonLines = JSON.stringify(PORTFOLIO.stack, null, 2).split("\n");
    return jsonLines.map((line) => ({
      text: line,
      tone: line.includes(":") ? "blue" : "default",
    }));
  }

  if (lower === "cat contact.txt") {
    return [
      { text: `email  -> ${PORTFOLIO.email}`, tone: "green", href: `mailto:${PORTFOLIO.email}` },
      ...PORTFOLIO.socials.map((s) => ({
        text: `${s.label.padEnd(6, " ")} -> ${s.handle}`,
        tone: "blue" as const,
        href: s.url,
      })),
    ];
  }

  if (lower.startsWith("open ")) {
    const target = lower.slice(5).trim();
    if (target === "github") {
      window.open(PORTFOLIO.github, "_blank", "noopener,noreferrer");
      return [{ text: `Opening ${PORTFOLIO.github} ...`, tone: "green" }];
    }
    const project = PORTFOLIO.projects.find(
      (p) => p.slug.toLowerCase() === target || p.name.toLowerCase() === target
    );
    if (project) {
      window.open(project.url, "_blank", "noopener,noreferrer");
      return [{ text: `Opening ${project.url} ...`, tone: "green" }];
    }
    return [
      {
        text: `open: unknown target '${target}'. Try: open github, open llm-d-router, open tab-cast`,
        tone: "error",
      },
    ];
  }

  if (lower === "uname -a") {
    return [
      {
        text: `PortfolioOS 1.0.0 ${PORTFOLIO.domain} Next.js-Static arm64/web`,
        tone: "muted",
      },
    ];
  }

  if (lower === "date") {
    return [{ text: new Date().toUTCString(), tone: "muted" }];
  }

  return [
    {
      text: `zsh: command not found: ${cmd}  (type 'help' for available commands)`,
      tone: "error",
    },
  ];
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    output: [
      { text: `${PORTFOLIO.name} — ${PORTFOLIO.role}`, tone: "green" },
      { text: PORTFOLIO.headline },
      { text: `location: ${PORTFOLIO.location}  •  status: ${PORTFOLIO.status}`, tone: "muted" },
    ],
  },
  {
    id: 2,
    command: "ls projects/",
    output: PORTFOLIO.projects.map((p) => ({
      text: `${p.name.padEnd(20, " ")} [${p.language}]  →  ${p.repo}`,
      tone: "blue",
      href: p.url,
    })),
  },
];

function toneClass(tone?: TerminalLine["tone"]) {
  switch (tone) {
    case "green":
      return "text-[#3fb950]";
    case "blue":
      return "text-[#58a6ff]";
    case "amber":
      return "text-[#d29922]";
    case "muted":
      return "text-[#8b949e]";
    case "error":
      return "text-[#f85149]";
    default:
      return "text-[#e6edf3]";
  }
}

export function TerminalHero() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami", "ls projects/"]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const nextId = useRef(3);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    if (hasInteracted.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    const onGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement !== inputRef.current &&
        !(document.activeElement instanceof HTMLInputElement) &&
        !(document.activeElement instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    hasInteracted.current = true;
    const result = buildCommandOutput(trimmed);

    if (result === "CLEAR") {
      setEntries([]);
    } else {
      const id = nextId.current++;
      setEntries((prev) => [...prev, { id, command: trimmed, output: result }]);
    }

    setHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 30));
    setHistoryIdx(-1);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <div className="rounded-xl border border-[#1e2633] bg-[#10141b]/95 shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden backdrop-blur-sm">
      {/* Terminal titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#141923] border-b border-[#1e2633]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]/90" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/90" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]/90" />
          <span className="ml-2 font-mono text-xs text-[#8b949e]">
            {PORTFOLIO.handle}@{PORTFOLIO.domain} — zsh
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#6e7681]">
          <span className="px-1.5 py-0.5 rounded bg-[#0a0c10] border border-[#1e2633] text-[#8b949e]">
            /
          </span>
          <span>focus</span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="p-4 sm:p-5 font-mono text-[13px] leading-relaxed max-h-[340px] overflow-y-auto cursor-text space-y-4"
      >
        {entries.length === 0 && (
          <p className="text-[#6e7681]">
            Terminal cleared. Type <span className="text-[#3fb950]">help</span> to see available commands.
          </p>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[#3fb950] select-none shrink-0">
                {PORTFOLIO.handle}@web:~$
              </span>
              <span className="text-[#e6edf3]">{entry.command}</span>
            </div>
            <div className="pl-0 sm:pl-2 space-y-0.5">
              {entry.output.map((line, i) => (
                <div
                  key={i}
                  className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}
                >
                  {line.href ? (
                    <a
                      href={line.href}
                      target={line.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={line.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      onClick={(e) => e.stopPropagation()}
                      className="hover:underline underline-offset-4"
                    >
                      {line.text}
                    </a>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Interactive prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <label
            htmlFor="terminal-input"
            className="text-[#3fb950] select-none shrink-0"
          >
            {PORTFOLIO.handle}@web:~$
          </label>
          <div className="relative flex-1 flex items-center">
            <input
              id="terminal-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help' or click a command below..."
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="w-full bg-transparent text-[#e6edf3] placeholder-[#484f58] focus:outline-none caret-[#3fb950]"
            />
          </div>
        </form>
      </div>

      {/* Quick command chips */}
      <div className="px-4 py-2.5 bg-[#0d1117] border-t border-[#1e2633] flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-[#6e7681] mr-1">run:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#141923] border border-[#1e2633] text-[#8b949e] hover:text-[#3fb950] hover:border-[#3fb950]/40 transition-colors cursor-pointer"
          >
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
