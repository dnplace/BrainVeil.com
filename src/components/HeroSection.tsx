import React from 'react';
import { Search, Terminal, Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { TopicCategory } from '../types';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: TopicCategory;
  onSelectCategory: (cat: TopicCategory) => void;
  onQuickStart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onQuickStart,
}) => {
  const topics: { id: TopicCategory; label: string }[] = [
    { id: 'all', label: 'All Topics' },
    { id: 'ai', label: 'AI & Local LLMs' },
    { id: 'linux', label: 'Linux & SysAdmin' },
    { id: 'windows', label: 'Windows 11' },
    { id: 'virtualization', label: 'Virtualization & Docker' },
    { id: 'hardware', label: 'Computer Hardware' },
    { id: 'programming', label: 'Programming' },
  ];

  return (
    <section className="relative border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Editorial Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
              <span>Open Engineering Resource</span>
              <span aria-hidden="true">·</span>
              <span>100% Free & Open Access</span>
              <span aria-hidden="true">·</span>
              <span>Updated for 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] text-balance">
              Free, In-Depth Computing Tutorials for Practical Engineers.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Master modern computing through step-by-step technical guides: local AI & LLM deployments, Linux server hardening, Windows 11 power tweaks, bare-metal virtualization, and PC hardware engineering.
            </p>

            {/* Search Input Box */}
            <div className="relative max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tutorials, commands, or topics (e.g., Ollama, Docker, SSH, PCIe 5.0, WSL2)..."
                className="w-full pl-11 pr-4 py-3 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Functional Category Filter Segmented Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {topics.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onSelectCategory(t.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === t.id
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Editorial Anchor Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-slate-100 dark:bg-slate-800 group">
              <img
                src="/src/assets/images/hero_computing_lab_1793303781977.jpg"
                alt="Modern computing engineer workbench with dual monitors, code, Linux shell and hardware components"
                className="w-full h-64 sm:h-80 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-5 text-white">
                <div className="text-xs font-semibold text-sky-400 mb-1 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Featured Interactive Guide</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold leading-snug mb-2">
                  Deploying Local LLMs with Ollama & Open-WebUI
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>12 min · Intermediate · GPU CUDA</span>
                  <button
                    onClick={onQuickStart}
                    className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-medium rounded text-xs transition-colors"
                  >
                    Start Reading →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Claim-to-Proof Adjacency Row (§1.H) */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">100% Free Always</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Zero subscriptions or paywalled steps</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Copy-Ready Shell Scripts</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Production-tested syntax with configs</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 shrink-0">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Hardware & Silicon Deep Dives</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">PCIe lanes, memory topology & VRMs</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-400 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Zero Slop or AI Fluff</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Grounded real-world troubleshooting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
