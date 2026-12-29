import React, { useState } from 'react';
import { Copy, Check, Search, Terminal } from 'lucide-react';
import { CHEATSHEETS } from '../data/cheatsheetsData';

export const CheatsheetViewer: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Docker', 'Linux', 'Windows WSL', 'Git', 'Ollama AI', 'Systemd'];

  const filteredCommands = CHEATSHEETS.filter((item) => {
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    const matchesSearch =
      query === '' ||
      item.command.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Editorial Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
          <Terminal className="w-4 h-4" />
          <span>Quick Reference Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Command Line Cheatsheets
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          Instantly searchable commands with 1-click clipboard copy for Docker, Linux sysadmin, Windows WSL, Git workflows, Ollama, and systemd units.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCat(c)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                selectedCat === c
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Cheatsheet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCommands.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-sm hover:border-sky-500/50 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-semibold text-sky-600 dark:text-sky-400">{item.category}</span>
                <span className="font-mono text-[11px]">{item.tags.join(' · ')}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Command Box */}
            <div className="p-3 bg-slate-950 text-slate-100 rounded-lg border border-slate-800 flex items-center justify-between gap-2 font-mono text-xs">
              <span className="truncate select-all">{item.command}</span>
              <button
                onClick={() => handleCopy(item.command, item.id)}
                className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors shrink-0 flex items-center gap-1 text-[11px]"
                title="Copy command"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCommands.length === 0 && (
        <div className="text-center py-12 text-slate-500 text-sm">
          No commands matching "{query}". Try searching for "docker", "ssh", or "wsl".
        </div>
      )}
    </div>
  );
};
