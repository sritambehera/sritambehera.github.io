import { PORTFOLIO } from "@/data/portfolio";
import { TerminalHero } from "@/components/TerminalHero";
import { ContactBlock } from "@/components/ContactBlock";

function SectionHeader({
  index,
  filename,
  subtitle,
}: {
  index: string;
  filename: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#1e2633]">
      <div className="flex items-baseline gap-3 font-mono">
        <span className="text-xs text-[#3fb950]">{index} //</span>
        <h2 className="text-lg sm:text-xl font-semibold text-[#e6edf3] tracking-tight">
          {filename}
        </h2>
      </div>
      {subtitle && (
        <span className="font-mono text-xs text-[#6e7681]">{subtitle}</span>
      )}
    </div>
  );
}

const STACK_SECTIONS = [
  { key: "languages", label: "languages", items: PORTFOLIO.stack.languages },
  {
    key: "systems_and_backend",
    label: "systems_and_backend",
    items: PORTFOLIO.stack.systems_and_backend,
  },
  {
    key: "frontend_and_native",
    label: "frontend_and_native",
    items: PORTFOLIO.stack.frontend_and_native,
  },
  {
    key: "infra_and_tooling",
    label: "infra_and_tooling",
    items: PORTFOLIO.stack.infra_and_tooling,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top sticky terminal bar */}
      <header className="sticky top-0 z-40 border-b border-[#1e2633]/90 bg-[#0a0c10]/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <a
            href="#"
            className="font-mono text-sm font-semibold text-[#e6edf3] flex items-center gap-1.5 hover:text-[#3fb950] transition-colors"
          >
            <span className="text-[#3fb950]">~</span>
            <span>/sritam</span>
            <span className="inline-block w-2 h-4 bg-[#3fb950] animate-cursor ml-0.5" />
          </a>

          <nav className="flex items-center gap-4 sm:gap-6 font-mono text-xs text-[#8b949e]">
            <a href="#about" className="hover:text-[#e6edf3] transition-colors">
              ./about
            </a>
            <a href="#projects" className="hover:text-[#e6edf3] transition-colors">
              ./projects
            </a>
            <a href="#stack" className="hover:text-[#e6edf3] transition-colors">
              ./stack
            </a>
            {PORTFOLIO.experience.length > 0 && (
              <a href="#experience" className="hover:text-[#e6edf3] transition-colors">
                ./log
              </a>
            )}
            <a href="#contact" className="hover:text-[#e6edf3] transition-colors">
              ./contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2 font-mono text-xs text-[#8b949e]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3fb950]" />
            </span>
            <span>{PORTFOLIO.domain}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20 sm:space-y-24">
        {/* Hero */}
        <section className="space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1e2633] bg-[#10141b] font-mono text-xs text-[#8b949e]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
              <span>{PORTFOLIO.role}</span>
              <span className="text-[#303d52]">•</span>
              <span>{PORTFOLIO.location}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#e6edf3]">
              {PORTFOLIO.name}
              <span className="text-[#3fb950]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#8b949e] max-w-2xl leading-relaxed">
              {PORTFOLIO.headline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs sm:text-sm">
              <a
                href="#projects"
                className="px-4 py-2 rounded-lg bg-[#3fb950]/15 border border-[#3fb950]/45 text-[#3fb950] hover:bg-[#3fb950]/25 transition-colors"
              >
                $ ls projects/
              </a>
              <a
                href={PORTFOLIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#10141b] border border-[#1e2633] text-[#e6edf3] hover:border-[#58a6ff]/50 hover:text-[#58a6ff] transition-colors"
              >
                github ↗
              </a>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg bg-[#10141b] border border-[#1e2633] text-[#8b949e] hover:border-[#303d52] hover:text-[#e6edf3] transition-colors"
              >
                ./contact.sh
              </a>
            </div>
          </div>

          <TerminalHero />
        </section>

        {/* 01 // About */}
        <section id="about" className="scroll-mt-20 space-y-6">
          <SectionHeader
            index="01"
            filename="about.md"
            subtitle="UTF-8 • LF • Markdown"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-[#1e2633] bg-[#10141b] p-5 sm:p-6 space-y-4">
              {PORTFOLIO.about.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#c9d1d9] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#1e2633] bg-[#10141b] p-5 sm:p-6 space-y-4">
              <div className="font-mono text-xs text-[#6e7681]">
                # core_focus
              </div>
              <ul className="space-y-4">
                {PORTFOLIO.focusAreas.map((area) => (
                  <li key={area.label} className="space-y-1">
                    <div className="font-mono text-xs sm:text-sm text-[#e6edf3] flex items-center gap-2">
                      <span className="text-[#3fb950]">▸</span>
                      <span>{area.label}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#8b949e] pl-4">
                      {area.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 // Projects */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <SectionHeader
            index="02"
            filename="projects/"
            subtitle={`${PORTFOLIO.projects.length} featured repos`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO.projects.map((project) => (
              <a
                key={project.slug}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-[#1e2633] bg-[#10141b] p-5 hover:border-[#3fb950]/50 hover:bg-[#121822] transition-all"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#8b949e]">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: project.languageColor }}
                      />
                      {project.language}
                    </span>
                    <span className="text-[#6e7681] group-hover:text-[#3fb950] group-hover:translate-x-0.5 transition-all">
                      open ↗
                    </span>
                  </div>

                  <div>
                    <h3 className="font-mono text-base font-semibold text-[#e6edf3] group-hover:text-[#58a6ff] transition-colors">
                      {project.name}
                    </h3>
                    <div className="font-mono text-[11px] text-[#6e7681] mt-0.5">
                      {project.repo}
                    </div>
                  </div>

                  <p className="text-sm text-[#8b949e] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-5 mt-2 border-t border-[#1e2633]/70">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0a0c10] border border-[#1e2633] text-[#8b949e]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>

          <div className="font-mono text-xs text-[#8b949e]">
            <a
              href={`${PORTFOLIO.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#58a6ff] transition-colors"
            >
              <span className="text-[#3fb950]">$</span>
              <span>gh repo list {PORTFOLIO.handle} --all</span>
              <span>↗</span>
            </a>
          </div>
        </section>

        {/* 03 // Tech Stack */}
        <section id="stack" className="scroll-mt-20 space-y-6">
          <SectionHeader
            index="03"
            filename="stack.json"
            subtitle="application/json"
          />

          <div className="rounded-xl border border-[#1e2633] bg-[#10141b] p-5 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto">
            <div className="text-[#6e7681]">{"{"}</div>
            <div className="pl-4 sm:pl-6 space-y-4 py-2">
              {STACK_SECTIONS.map((group, idx) => (
                <div key={group.key} className="space-y-2">
                  <div>
                    <span className="text-[#58a6ff]">&quot;{group.label}&quot;</span>
                    <span className="text-[#8b949e]">: [</span>
                  </div>
                  <div className="pl-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#0a0c10] border border-[#1e2633] text-[#e6edf3] hover:border-[#3fb950]/45 transition-colors"
                      >
                        <span className="text-[#3fb950]">&quot;</span>
                        {item}
                        <span className="text-[#3fb950]">&quot;</span>
                      </span>
                    ))}
                  </div>
                  <div className="text-[#8b949e]">
                    ]{idx < STACK_SECTIONS.length - 1 ? "," : ""}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-[#6e7681]">{"}"}</div>
          </div>
        </section>

        {/* Optional Experience Log (renders automatically once entries are added in src/data/portfolio.ts) */}
        {PORTFOLIO.experience.length > 0 && (
          <section id="experience" className="scroll-mt-20 space-y-6">
            <SectionHeader
              index="04"
              filename="experience.log"
              subtitle="git log --stat"
            />

            <div className="space-y-4">
              {PORTFOLIO.experience.map((item) => (
                <div
                  key={item.commit}
                  className="rounded-xl border border-[#1e2633] bg-[#10141b] p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[#d29922]">commit {item.commit}</span>
                    <span className="text-[#8b949e]">{item.period}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#e6edf3]">
                      {item.role}{" "}
                      <span className="text-[#58a6ff] font-mono text-sm">
                        @ {item.company}
                      </span>
                    </h3>
                    <p className="text-sm text-[#8b949e] mt-1">{item.summary}</p>
                  </div>
                  {item.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-1 text-sm text-[#c9d1d9]">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#3fb950] font-mono">+</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 space-y-6">
          <SectionHeader
            index={PORTFOLIO.experience.length > 0 ? "05" : "04"}
            filename="contact.sh"
            subtitle="executable"
          />
          <ContactBlock />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e2633] mt-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#6e7681]">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO.name} — {PORTFOLIO.domain}
          </div>
          <div className="flex items-center gap-3">
            <span>Next.js</span>
            <span>•</span>
            <span>GitHub Pages</span>
            <span>•</span>
            <span className="text-[#3fb950]">exit 0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
