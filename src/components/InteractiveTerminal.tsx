import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Trash2, Play, CornerDownLeft, Info } from 'lucide-react';
import { executeCommand, TerminalOutputLine } from '../utils/terminalEngine';

interface InteractiveTerminalProps {
  initialCommand?: string;
  onClearInitialCommand?: () => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  initialCommand,
  onClearInitialCommand,
}) => {
  const [history, setHistory] = useState<TerminalOutputLine[]>([
    {
      id: 'welcome-1',
      type: 'output',
      text: 'TechTutorials Linux Lab Environment v3.4 [Ubuntu 24.04 LTS x86_64]',
    },
    {
      id: 'welcome-2',
      type: 'output',
      text: 'Type "help" to view diagnostic commands, or click any quick command below.',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    if (initialCommand) {
      handleRunCommand(initialCommand);
      onClearInitialCommand?.();
    }
  }, [initialCommand]);

  const handleRunCommand = (cmdText: string) => {
    if (!cmdText.trim()) return;
    if (cmdText.trim().toLowerCase() === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    const output = executeCommand(cmdText);
    setHistory((prev) => [...prev, ...output]);
    setCommandHistory((prev) => [...prev, cmdText]);
    setHistoryIndex(-1);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleRunCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(commandHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= commandHistory.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      }
    }
  };

  const quickCommands = [
    'uname -a',
    'nvidia-smi',
    'docker ps',
    'ollama list',
    'systemctl status ollama',
    'free -h',
    'df -h',
    'cat Modelfile',
    'help',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Intro Editorial Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
          <Terminal className="w-4 h-4" />
          <span>Interactive Sandbox</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Linux Command Line Simulator
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          Test real sysadmin and DevOps commands in an interactive simulated Linux environment without risking your own operating system.
        </p>
      </div>

      {/* Quick Launch Command Bar */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5 p-2 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
        <span className="text-slate-500 font-semibold px-2 flex items-center gap-1">
          <Play className="w-3 h-3 text-sky-600" />
          <span>Quick Run:</span>
        </span>
        {quickCommands.map((qCmd) => (
          <button
            key={qCmd}
            onClick={() => handleRunCommand(qCmd)}
            className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-mono text-[11px] transition-colors"
          >
            {qCmd}
          </button>
        ))}
        <button
          onClick={() => setHistory([])}
          className="ml-auto px-2 py-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors flex items-center gap-1"
          title="Clear screen"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Clear</span>
        </button>
      </div>

      {/* Terminal Window Box */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="rounded-xl overflow-hidden border border-slate-800 bg-[#0c1017] shadow-xl font-mono text-xs sm:text-sm text-slate-200 min-h-[460px] flex flex-col cursor-text"
      >
        {/* Terminal Title Bar */}
        <div className="bg-[#161b22] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-xs text-slate-400 font-medium">
              sysadmin@techtutorials-node: ~/workspace
            </span>
          </div>
          <div className="text-[11px] text-slate-500">
            x86_64 · bash 5.2
          </div>
        </div>

        {/* Scrollable Output Stream */}
        <div className="p-4 flex-1 overflow-y-auto space-y-1.5 leading-relaxed">
          {history.map((line) => {
            if (line.type === 'command') {
              return (
                <div key={line.id} className="text-sky-400 font-semibold pt-1">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'error') {
              return (
                <div key={line.id} className="text-rose-400">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'success') {
              return (
                <div key={line.id} className="text-emerald-400">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'table') {
              return (
                <div key={line.id} className="text-slate-300 whitespace-pre font-mono text-[11px] sm:text-xs">
                  {line.text}
                </div>
              );
            }
            return (
              <div key={line.id} className="text-slate-300 whitespace-pre-wrap">
                {line.text}
              </div>
            );
          })}

          {/* Active Prompt Line */}
          <div className="flex items-center gap-2 pt-2 text-slate-100">
            <span className="text-emerald-400 font-bold select-none">sysadmin@tt</span>
            <span className="text-slate-500 select-none">:</span>
            <span className="text-sky-400 font-bold select-none">~/workspace</span>
            <span className="text-slate-300 font-bold select-none">$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono text-xs sm:text-sm p-0 m-0 focus:ring-0"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
            <button
              onClick={() => handleRunCommand(inputVal)}
              className="text-slate-500 hover:text-slate-200 p-1 rounded"
              title="Execute"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div ref={terminalEndRef} />
        </div>

        {/* Status Bar */}
        <div className="bg-[#161b22] px-4 py-1.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 select-none">
          <div className="flex items-center gap-2">
            <Info className="w-3 h-3" />
            <span>Press Enter to execute · Up/Down arrows for history</span>
          </div>
          <span>Session: active</span>
        </div>
      </div>
    </div>
  );
};
