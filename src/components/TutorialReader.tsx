import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle,
  Copy,
  Check,
  Bookmark,
  Share2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Info,
  ChevronRight,
  ChevronLeft,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { Tutorial, TutorialStep } from '../types';

interface TutorialReaderProps {
  tutorial: Tutorial;
  onBack: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  completedStepIds: string[];
  onToggleStepComplete: (stepId: string) => void;
  onOpenTerminalWithCommand?: (cmd: string) => void;
}

export const TutorialReader: React.FC<TutorialReaderProps> = ({
  tutorial,
  onBack,
  isBookmarked,
  onToggleBookmark,
  completedStepIds,
  onToggleStepComplete,
  onOpenTerminalWithCommand,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [shareFeedback, setShareFeedback] = useState(false);

  const activeStep: TutorialStep = tutorial.steps[activeStepIndex] || tutorial.steps[0];
  const totalSteps = tutorial.steps.length;
  const completedCount = tutorial.steps.filter((s) => completedStepIds.includes(s.id)).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareFeedback(true);
    setTimeout(() => setShareFeedback(false), 2000);
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors pb-24">
      {/* Top Floating Progress Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Tutorials</span>
          </button>

          {/* Progress Indicator */}
          <div className="flex-1 max-w-md hidden sm:block">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[200px]">
                {tutorial.title}
              </span>
              <span className="font-mono tabular-nums">
                {completedCount}/{totalSteps} steps ({progressPercent}%)
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-sky-600 dark:bg-sky-500 h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
              title="Copy share link"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{shareFeedback ? 'Copied Link!' : 'Share'}</span>
            </button>

            <button
              onClick={() => onToggleBookmark(tutorial.id)}
              className={`p-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                isBookmarked
                  ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden md:inline">{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Editorial Header */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-sky-600 dark:text-sky-400">{tutorial.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{tutorial.difficulty}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{tutorial.readTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>Updated {tutorial.updatedDate}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {tutorial.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {tutorial.overview}
          </p>

          {/* Prerequisites */}
          {tutorial.prerequisites && tutorial.prerequisites.length > 0 && (
            <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-sm">
              <span className="font-semibold text-slate-900 dark:text-white block mb-2">Prerequisites:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300 text-xs sm:text-sm">
                {tutorial.prerequisites.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Step Progression Tabs (Segmented bar for fast chapter jumping) */}
        <div className="mb-8">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
            Tutorial Steps
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {tutorial.steps.map((step, idx) => {
              const isCompleted = completedStepIds.includes(step.id);
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`text-left p-3 rounded-lg border transition-all text-xs ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-500 dark:border-sky-400 text-sky-900 dark:text-sky-200 font-semibold shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[11px] text-slate-400">Step {idx + 1}</span>
                    {isCompleted && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
                  </div>
                  <div className="line-clamp-2 leading-snug">{step.title.replace(/Step \d+:\s*/, '')}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detailed Content View */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-sm mb-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold mb-1">
                Step {activeStepIndex + 1} of {totalSteps} · {activeStep.durationMinutes} min
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {activeStep.title}
              </h2>
            </div>

            {/* Mark Step Complete Checkbox */}
            <button
              onClick={() => onToggleStepComplete(activeStep.id)}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                completedStepIds.includes(activeStep.id)
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <Check className={`w-4 h-4 ${completedStepIds.includes(activeStep.id) ? 'stroke-[2.5]' : 'opacity-40'}`} />
              <span>{completedStepIds.includes(activeStep.id) ? 'Step Completed' : 'Mark as Complete'}</span>
            </button>
          </div>

          {/* Explanation Body */}
          <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base space-y-4">
            <p>{activeStep.content}</p>
          </div>

          {/* Terminal Command One-Liner (if present) */}
          {activeStep.terminalCommand && (
            <div className="p-3.5 bg-slate-950 text-slate-100 rounded-lg border border-slate-800 flex items-center justify-between gap-3 text-xs sm:text-sm font-mono">
              <div className="flex items-center gap-2 truncate">
                <span className="text-sky-400 select-none">$</span>
                <span className="truncate">{activeStep.terminalCommand}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleCopyCode(activeStep.terminalCommand!, `cmd-${activeStep.id}`)}
                  className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors text-xs flex items-center gap-1"
                  title="Copy command"
                >
                  {copiedSnippetId === `cmd-${activeStep.id}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">Copy</span>
                </button>
                {onOpenTerminalWithCommand && (
                  <button
                    onClick={() => onOpenTerminalWithCommand(activeStep.terminalCommand!)}
                    className="p-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded transition-colors text-xs flex items-center gap-1"
                    title="Run in Interactive Lab"
                  >
                    <TerminalIcon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Run in Lab</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Rich Code Snippet Block */}
          {activeStep.code && (
            <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 text-xs sm:text-sm font-mono shadow-sm">
              <div className="bg-slate-900/90 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="text-slate-300 font-medium">
                  {activeStep.code.filename || `${activeStep.code.language} snippet`}
                </span>
                <div className="flex items-center gap-3">
                  <span className="uppercase text-[10px] tracking-wider text-slate-500">
                    {activeStep.code.language}
                  </span>
                  <button
                    onClick={() => handleCopyCode(activeStep.code!.code, activeStep.id)}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedSnippetId === activeStep.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 text-[11px]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[11px]">Copy code</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="p-4 overflow-x-auto text-xs sm:text-sm leading-relaxed text-slate-200">
                <code>{activeStep.code.code}</code>
              </pre>
            </div>
          )}

          {/* Callout Box (Adhering to §1.C: hairline borders, no thick left border) */}
          {activeStep.callout && (
            <div
              className={`p-4 rounded-lg border text-sm ${
                activeStep.callout.type === 'tip'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200'
                  : activeStep.callout.type === 'warning'
                  ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-200'
                  : activeStep.callout.type === 'arch'
                  ? 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/80 text-indigo-900 dark:text-indigo-200'
                  : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800/80 text-sky-900 dark:text-sky-200'
              }`}
            >
              <div className="flex items-center gap-2 font-bold mb-1.5">
                {activeStep.callout.type === 'tip' && <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                {activeStep.callout.type === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                {activeStep.callout.type === 'arch' && <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                {activeStep.callout.type === 'note' && <Info className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
                <span>{activeStep.callout.title}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed opacity-95">
                {activeStep.callout.content}
              </p>
            </div>
          )}

          {/* Key Takeaways */}
          {activeStep.keyTakeaways && activeStep.keyTakeaways.length > 0 && (
            <div className="pt-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                Key Takeaways
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {activeStep.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Step Navigation Controls */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeStepIndex === 0}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Step</span>
            </button>

            <span className="text-xs font-mono text-slate-400">
              {activeStepIndex + 1} / {totalSteps}
            </span>

            <button
              onClick={() => setActiveStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))}
              disabled={activeStepIndex === totalSteps - 1}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* End of Tutorial Quiz */}
        {tutorial.quiz && tutorial.quiz.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="mb-6">
              <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-1">
                Knowledge Check
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Review Questions & Concept Test
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Verify your understanding of the concepts covered in this guide.
              </p>
            </div>

            <div className="space-y-6">
              {tutorial.quiz.map((q, qIdx) => {
                const selectedOpt = selectedAnswers[q.id];
                const hasAnswered = selectedOpt !== undefined;
                const isCorrect = selectedOpt === q.correctAnswer;

                return (
                  <div key={q.id} className="p-4 sm:p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                      {qIdx + 1}. {q.question}
                    </div>

                    <div className="space-y-2 mb-3">
                      {q.options.map((option, optIdx) => {
                        let btnStyle = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400';

                        if (hasAnswered) {
                          if (optIdx === q.correctAnswer) {
                            btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                          } else if (optIdx === selectedOpt && !isCorrect) {
                            btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectQuizAnswer(q.id, optIdx)}
                            className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{option}</span>
                            {hasAnswered && optIdx === q.correctAnswer && (
                              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div className={`p-3 rounded text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-100/60 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200'
                          : 'bg-amber-100/60 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
                      }`}>
                        <span className="font-bold mr-1">{isCorrect ? 'Correct!' : 'Explanation:'}</span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
