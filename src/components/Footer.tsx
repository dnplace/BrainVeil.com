import React from 'react';
import { TopicCategory } from '../types';

interface FooterProps {
  onSelectCategory: (cat: TopicCategory) => void;
  onSelectTab: (tab: 'tutorials' | 'terminal' | 'hardware' | 'virtualization' | 'cheatsheets') => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onSelectTab }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-sky-600 text-white flex items-center justify-center font-bold text-xs tracking-wider">
                TT
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                TechTutorials<span className="text-sky-600 dark:text-sky-400">.net</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Free, high-fidelity computer tutorials and interactive engineering labs covering AI, Linux, Windows 11, virtualization, hardware, and modern programming.
            </p>
          </div>

          {/* Topic Links */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Tutorial Topics
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('ai');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Artificial Intelligence & LLMs
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('linux');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Linux Systems & Hardening
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('windows');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Windows 11 & WSL2 Power Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('virtualization');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Docker & Bare-Metal Hypervisors
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('hardware');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Computer Hardware & PCIe Lanes
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTab('tutorials');
                    onSelectCategory('programming');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Modern Python & Systems Rust
                </button>
              </li>
            </ul>
          </div>

          {/* Interactive Tools */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Interactive Sandboxes
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => onSelectTab('terminal')}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Linux Command Terminal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('hardware')}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Motherboard Pinout Explorer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('virtualization')}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Virtualization Stack Matrix
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('cheatsheets')}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  Command Quick Reference
                </button>
              </li>
            </ul>
          </div>

          {/* Open Philosophy */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Open Educational Mission
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              All guides, configurations, and cheatsheets on TechTutorials.net are open, free from paywalls, and designed to foster practical computer systems literacy.
            </p>
            <div className="text-[11px] text-slate-400 font-mono">
              Crafted for builders, sysadmins, and curious developers.
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} TechTutorials.net. All rights reserved. Free Educational Resource.</div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
              Terms of Use
            </span>
            <span className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
              Open Source
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
