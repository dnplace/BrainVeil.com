import React from 'react';
import { Bookmark, Moon, Sun, Terminal } from 'lucide-react';

interface NavbarProps {
  activeTab: 'tutorials' | 'terminal' | 'hardware' | 'virtualization' | 'cheatsheets';
  onSelectTab: (tab: 'tutorials' | 'terminal' | 'hardware' | 'virtualization' | 'cheatsheets') => void;
  savedCount: number;
  onOpenBookmarks: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  savedCount,
  onOpenBookmarks,
  isDarkMode,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => onSelectTab('tutorials')}
          className="text-left group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="w-8 h-8 rounded bg-sky-600 text-white flex items-center justify-center font-bold text-sm tracking-wider shadow-sm group-hover:bg-sky-500 transition-colors">
            TT
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
            TechTutorials<span className="text-sky-600 dark:text-sky-400">.net</span>
          </span>
        </button>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button
            onClick={() => onSelectTab('tutorials')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
              activeTab === 'tutorials'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Tutorials
          </button>
          <button
            onClick={() => onSelectTab('terminal')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 flex items-center gap-1.5 ${
              activeTab === 'terminal'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Interactive Labs
          </button>
          <button
            onClick={() => onSelectTab('hardware')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
              activeTab === 'hardware'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Hardware Lab
          </button>
          <button
            onClick={() => onSelectTab('virtualization')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
              activeTab === 'virtualization'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Virtualization
          </button>
          <button
            onClick={() => onSelectTab('cheatsheets')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
              activeTab === 'cheatsheets'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Cheatsheets
          </button>
        </nav>

        {/* Zone 3: 1 primary action area */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenBookmarks}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Bookmark className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Saved</span>
            {savedCount > 0 && (
              <span className="font-mono text-[11px] px-1.5 py-0.2 bg-sky-600 text-white rounded">
                {savedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav row */}
      <div className="md:hidden flex items-center justify-around px-2 py-2 border-t border-slate-200 dark:border-slate-800 text-xs overflow-x-auto">
        <button
          onClick={() => onSelectTab('tutorials')}
          className={`px-3 py-1.5 rounded font-medium whitespace-nowrap ${
            activeTab === 'tutorials' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Tutorials
        </button>
        <button
          onClick={() => onSelectTab('terminal')}
          className={`px-3 py-1.5 rounded font-medium whitespace-nowrap ${
            activeTab === 'terminal' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Labs
        </button>
        <button
          onClick={() => onSelectTab('hardware')}
          className={`px-3 py-1.5 rounded font-medium whitespace-nowrap ${
            activeTab === 'hardware' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Hardware
        </button>
        <button
          onClick={() => onSelectTab('virtualization')}
          className={`px-3 py-1.5 rounded font-medium whitespace-nowrap ${
            activeTab === 'virtualization' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Virtualization
        </button>
        <button
          onClick={() => onSelectTab('cheatsheets')}
          className={`px-3 py-1.5 rounded font-medium whitespace-nowrap ${
            activeTab === 'cheatsheets' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Cheatsheets
        </button>
      </div>
    </header>
  );
};
