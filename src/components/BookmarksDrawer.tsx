import React from 'react';
import { X, Bookmark, ArrowRight, Trash2 } from 'lucide-react';
import { TUTORIALS } from '../data/tutorialsData';
import { Tutorial } from '../types';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedIds: string[];
  completedStepIds: string[];
  onSelectTutorial: (tutorial: Tutorial) => void;
  onRemoveBookmark: (id: string) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedIds,
  completedStepIds,
  onSelectTutorial,
  onRemoveBookmark,
}) => {
  if (!isOpen) return null;

  const bookmarkedTutorials = TUTORIALS.filter((t) => bookmarkedIds.includes(t.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full overflow-y-auto shadow-2xl p-6 flex flex-col justify-between z-10 transition-transform">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Saved Tutorials ({bookmarkedTutorials.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {bookmarkedTutorials.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No saved tutorials yet
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
                Click the bookmark icon on any tutorial card to save it for quick offline reference or progress tracking.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookmarkedTutorials.map((tutorial) => {
                const totalSteps = tutorial.steps.length;
                const completedSteps = tutorial.steps.filter((s) => completedStepIds.includes(s.id)).length;
                const progress = Math.round((completedSteps / totalSteps) * 100);

                return (
                  <div
                    key={tutorial.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-sky-500/50 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span className="font-semibold text-sky-600 dark:text-sky-400">
                        {tutorial.categoryLabel}
                      </span>
                      <button
                        onClick={() => onRemoveBookmark(tutorial.id)}
                        className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4
                      onClick={() => {
                        onSelectTutorial(tutorial);
                        onClose();
                      }}
                      className="font-bold text-sm text-slate-900 dark:text-white cursor-pointer hover:text-sky-600 dark:hover:text-sky-400 transition-colors mb-2 line-clamp-2"
                    >
                      {tutorial.title}
                    </h4>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                        <span>Progress</span>
                        <span className="font-mono tabular-nums">{progress}% ({completedSteps}/{totalSteps})</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1 rounded-full overflow-hidden">
                        <div
                          className="bg-sky-600 h-1 rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onSelectTutorial(tutorial);
                        onClose();
                      }}
                      className="w-full py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-xs font-semibold rounded-lg text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Resume Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 text-center">
          Bookmarks and step progress are stored locally in your browser.
        </div>
      </div>
    </div>
  );
};
