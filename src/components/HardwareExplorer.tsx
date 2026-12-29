import React, { useState } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { MOTHERBOARD_HOTSPOTS } from '../data/hardwareLabData';
import { MotherboardHotspot } from '../types';

export const HardwareExplorer: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<MotherboardHotspot>(
    MOTHERBOARD_HOTSPOTS[0]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Editorial Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
          <Cpu className="w-4 h-4" />
          <span>Interactive Hardware Topology Explorer</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Motherboard Architecture & Pinout Explorer
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          Click the glowing inspection markers on the high-end ATX motherboard below to explore PCIe direct lane routing, daisy-chain DDR5 memory channels, VRM power phases, and avoid assembly errors.
        </p>
      </div>

      {/* Component Quick Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-6 p-2 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
        {MOTHERBOARD_HOTSPOTS.map((spot) => {
          const isSelected = selectedHotspot.id === spot.id;
          return (
            <button
              key={spot.id}
              onClick={() => setSelectedHotspot(spot)}
              className={`px-3 py-1.5 rounded font-medium transition-colors ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {spot.title.split(' ')[0]} {spot.title.split(' ')[1]}
            </button>
          );
        })}
      </div>

      {/* 2-Zone Interactive Sandbox (§2.A of Education Reference) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Visual Stage: Motherboard with Hotspot Pins (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm relative group">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
            <img
              src="/src/assets/images/topic_hardware_motherboard_1793303782666.jpg"
              alt="Detailed photography of modern motherboard with heatsinks, PCIe and CPU socket"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Overlay Hotspot Markers */}
            {MOTHERBOARD_HOTSPOTS.map((spot) => {
              const isSelected = selectedHotspot.id === spot.id;

              return (
                <button
                  key={spot.id}
                  onClick={() => setSelectedHotspot(spot)}
                  style={{ top: `${spot.yPercent}%`, left: `${spot.xPercent}%` }}
                  aria-label={`Inspect ${spot.title}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-1.5 rounded-full transition-transform focus:outline-none z-10 ${
                    isSelected ? 'scale-125' : 'hover:scale-110'
                  }`}
                >
                  <div className="relative flex items-center justify-center">
                    <span
                      className={`absolute w-7 h-7 rounded-full opacity-75 ${
                        isSelected ? 'bg-sky-400 animate-ping' : 'bg-amber-400/60'
                      }`}
                    />
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white shadow-lg ${
                        isSelected ? 'bg-sky-600 ring-2 ring-sky-300' : 'bg-slate-900 hover:bg-sky-600'
                      }`}
                    >
                      ●
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Click instruction banner at bottom */}
            <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded border border-slate-700/60 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-sky-400" />
                <span>Hover and click any numbered pin to inspect hardware architecture</span>
              </span>
              <span className="font-mono text-sky-400 hidden sm:inline">Active: {selectedHotspot.badge}</span>
            </div>
          </div>
        </div>

        {/* Right Concept & Control Deck (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>{selectedHotspot.interfaceStandard}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedHotspot.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {selectedHotspot.shortDesc}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Electrical & Architecture Specs
            </span>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 font-mono">
              {selectedHotspot.fullSpecs}
            </p>
          </div>

          {/* Best Practice Callout */}
          <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Engineering Best Practice</span>
            </div>
            <p className="leading-relaxed opacity-95">
              {selectedHotspot.bestPractice}
            </p>
          </div>

          {/* Common Mistake Callout */}
          <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/80 text-rose-900 dark:text-rose-200 text-xs sm:text-sm space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>Critical Assembly Mistake to Avoid</span>
            </div>
            <p className="leading-relaxed opacity-95">
              {selectedHotspot.commonMistake}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
