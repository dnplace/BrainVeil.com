import React from 'react';
import { Bookmark, Clock, ArrowRight } from 'lucide-react';
import { Tutorial } from '../types';

interface TutorialCardProps {
  tutorial: Tutorial;
  isBookmarked: boolean;
  onToggleBookmark: (id: string, e: React.MouseEvent) => void;
  onSelect: (tutorial: Tutorial) => void;
  completedStepsCount?: number;
}

export const TutorialCard: React.FC<TutorialCardProps> = ({
  tutorial,
  isBookmarked,
  onToggleBookmark,
  onSelect,
  completedStepsCount = 0,
}) => {
  const totalSteps = tutorial.steps.length;
  const progressPercent = totalSteps > 0 ? Math.round((completedStepsCount / totalSteps) * 100) : 0;

  return (
    <div
      onClick={() => onSelect(tutorial)}
      className="group cursor-pointer flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-sky-500/60 dark:hover:border-sky-400/60 hover:shadow-md transition-all duration-200"
    >
      <div>
        {/* Unboxed Metadata Kicker (§1.A: No pill badge sandwich) */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sky-600 dark:text-sky-400">{tutorial.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{tutorial.difficulty}</span>
          </div>

          <button
            onClick={(e) => onToggleBookmark(tutorial.id, e)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark tutorial'}
            className="p-1 rounded text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <Bookmark
              className={`w-4 h-4 ${
                isBookmarked ? 'fill-sky-600 text-sky-600 dark:fill-sky-400 dark:text-sky-400' : ''
              }`}
            />
          </button>
        </div>

        {/* Lead with title directly */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug mb-2">
          {tutorial.title}
        </h3>

        {/* Short Summary */}
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 leading-relaxed">
          {tutorial.summary}
        </p>
      </div>

      {/* Card Footer: Metadata and Progress */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
        {progressPercent > 0 && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-1">
              <span>Progress</span>
              <span className="font-mono tabular-nums">{progressPercent}% ({completedStepsCount}/{totalSteps})</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1 overflow-hidden">
              <div
                className="bg-sky-600 dark:bg-sky-500 h-1 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 font-mono tabular-nums">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{tutorial.readTimeMinutes} min read</span>
            <span aria-hidden="true" className="mx-1">·</span>
            <span>{tutorial.steps.length} steps</span>
          </div>

          <div className="flex items-center gap-1 text-sky-600 dark:text-sky-400 font-medium group-hover:translate-x-0.5 transition-transform">
            <span>Read guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
