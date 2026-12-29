import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TutorialCard } from './components/TutorialCard';
import { TutorialReader } from './components/TutorialReader';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { HardwareExplorer } from './components/HardwareExplorer';
import { VirtualizationExplorer } from './components/VirtualizationExplorer';
import { CheatsheetViewer } from './components/CheatsheetViewer';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { Footer } from './components/Footer';
import { TUTORIALS } from './data/tutorialsData';
import { TopicCategory, Tutorial } from './types';
import { Filter, Sparkles, BookOpen, Layers } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'tutorials' | 'terminal' | 'hardware' | 'virtualization' | 'cheatsheets'
  >('tutorials');

  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  // Bookmarks & Step Completion stored in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('techtutorials_bookmarks');
      return stored ? JSON.parse(stored) : ['ai-ollama-local-llm', 'hardware-pc-building-architecture'];
    } catch {
      return ['ai-ollama-local-llm'];
    }
  });

  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('techtutorials_completed_steps');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [terminalInitialCommand, setTerminalInitialCommand] = useState<string | undefined>(undefined);

  // Dual-Theme: dark mode toggle with proper document.documentElement synchronization (§1.F)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const savedTheme = localStorage.getItem('techtutorials_theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('techtutorials_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('techtutorials_completed_steps', JSON.stringify(completedStepIds));
    } catch {
      // ignore storage errors
    }
  }, [completedStepIds]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('techtutorials_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('techtutorials_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleStepComplete = (stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleOpenTerminalWithCommand = (cmd: string) => {
    setTerminalInitialCommand(cmd);
    setActiveTab('terminal');
    setSelectedTutorial(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter tutorials
  const filteredTutorials = TUTORIALS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    const matchesDifficulty =
      selectedDifficulty === 'all' || item.difficulty === selectedDifficulty;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === '' ||
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.overview.toLowerCase().includes(query) ||
      item.tags.some((t) => t.toLowerCase().includes(query)) ||
      item.steps.some(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.content.toLowerCase().includes(query) ||
          s.terminalCommand?.toLowerCase().includes(query)
      );

    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-sky-500/20 selection:text-sky-700 dark:selection:text-sky-300">
      {/* Top Bar (§2: Top Bar Contract) */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setSelectedTutorial(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        savedCount={bookmarkedIds.length}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((prev) => !prev)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* If viewing a single tutorial, render reader */}
        {selectedTutorial ? (
          <TutorialReader
            tutorial={selectedTutorial}
            onBack={() => setSelectedTutorial(null)}
            isBookmarked={bookmarkedIds.includes(selectedTutorial.id)}
            onToggleBookmark={toggleBookmark}
            completedStepIds={completedStepIds}
            onToggleStepComplete={toggleStepComplete}
            onOpenTerminalWithCommand={handleOpenTerminalWithCommand}
          />
        ) : (
          <>
            {activeTab === 'tutorials' && (
              <>
                {/* Hero Section with Search and Featured Guide */}
                <HeroSection
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  onQuickStart={() => {
                    const featured = TUTORIALS[0];
                    if (featured) setSelectedTutorial(featured);
                  }}
                />

                {/* Tutorial Library Container */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                  {/* Category Filter and Count Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                        <span>Curated Engineering Tutorials</span>
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Showing <span className="font-mono font-semibold text-slate-900 dark:text-white">{filteredTutorials.length}</span> verified guides
                        {selectedCategory !== 'all' && ` in ${selectedCategory.toUpperCase()}`}
                      </p>
                    </div>

                    {/* Difficulty Segmented Filter (§1.A: Functional buttons, not static pills) */}
                    <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs self-start sm:self-auto">
                      <span className="text-slate-400 pl-2 pr-1 flex items-center gap-1 font-medium">
                        <Filter className="w-3 h-3" />
                        <span>Level:</span>
                      </span>
                      {['all', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
                        <button
                          key={diff}
                          onClick={() => setSelectedDifficulty(diff)}
                          className={`px-2.5 py-1 rounded font-medium transition-colors ${
                            selectedDifficulty === diff
                              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {diff === 'all' ? 'All' : diff}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tutorial Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTutorials.map((tut) => {
                      const completedCount = tut.steps.filter((s) =>
                        completedStepIds.includes(s.id)
                      ).length;

                      return (
                        <TutorialCard
                          key={tut.id}
                          tutorial={tut}
                          isBookmarked={bookmarkedIds.includes(tut.id)}
                          onToggleBookmark={toggleBookmark}
                          onSelect={(t) => {
                            setSelectedTutorial(t);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          completedStepsCount={completedCount}
                        />
                      );
                    })}
                  </div>

                  {filteredTutorials.length === 0 && (
                    <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8">
                      <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                        <Filter className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">
                        No tutorials matched your criteria
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1 mb-4">
                        Try clearing your search query or selecting "All Topics" to browse the full computing catalogue.
                      </p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory('all');
                          setSelectedDifficulty('all');
                        }}
                        className="px-4 py-2 text-xs font-semibold bg-sky-600 text-white rounded-lg hover:bg-sky-500 transition-colors"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  )}

                  {/* Learning Tracks Callout Banner */}
                  <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white border border-slate-800 shadow-md">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-8 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider">
                          <Sparkles className="w-4 h-4" />
                          <span>Structured Learning Pathways</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold">
                          Looking for a step-by-step engineering roadmap?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                          Whether your goal is configuring a 24/7 self-hosted Proxmox homelab, training local AI agents with GPU passthrough, or mastering modern Linux production systems, our interactive labs guide your journey.
                        </p>
                      </div>
                      <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5">
                        <button
                          onClick={() => setActiveTab('terminal')}
                          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg text-xs transition-colors text-center"
                        >
                          Launch Linux Terminal Lab →
                        </button>
                        <button
                          onClick={() => setActiveTab('hardware')}
                          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold rounded-lg text-xs transition-colors text-center"
                        >
                          Inspect Hardware Topology →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'terminal' && (
              <InteractiveTerminal
                initialCommand={terminalInitialCommand}
                onClearInitialCommand={() => setTerminalInitialCommand(undefined)}
              />
            )}

            {activeTab === 'hardware' && <HardwareExplorer />}

            {activeTab === 'virtualization' && <VirtualizationExplorer />}

            {activeTab === 'cheatsheets' && <CheatsheetViewer />}
          </>
        )}
      </main>

      {/* Bookmarks Slide-over Drawer */}
      <BookmarksDrawer
        isOpen={isBookmarksOpen}
        onClose={() => setIsBookmarksOpen(false)}
        bookmarkedIds={bookmarkedIds}
        completedStepIds={completedStepIds}
        onSelectTutorial={(tut) => {
          setSelectedTutorial(tut);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onRemoveBookmark={(id) => toggleBookmark(id)}
      />

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setSelectedTutorial(null);
          setActiveTab('tutorials');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setSelectedTutorial(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
