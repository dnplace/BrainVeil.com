import React, { useState } from 'react';
import { Layers, Server, Zap, Shield, Check, X } from 'lucide-react';
import { VIRTUALIZATION_MODELS } from '../data/virtualizationData';
import { VirtualizationModel } from '../types';

export const VirtualizationExplorer: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<VirtualizationModel>(
    VIRTUALIZATION_MODELS[0]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Editorial Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
          <Layers className="w-4 h-4" />
          <span>Interactive Architectural Sandbox</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Virtualization & Container Stack Visualizer
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          Compare how Type-1 Hypervisors, Type-2 Hypervisors, Docker Containers, and MicroVMs interact with physical silicon, Linux kernels, and memory controllers.
        </p>
      </div>

      {/* Model Selection Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8">
        {VIRTUALIZATION_MODELS.map((model) => {
          const isSelected = selectedModel.id === model.id;
          return (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-500 text-sky-900 dark:text-sky-200 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-semibold">{model.title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {model.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* 2-Column Architectural Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        {/* Left Column: Interactive Layer Stack (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Execution Layer Hierarchy
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Top-down stack from user code down to physical motherboard silicon
              </p>
            </div>
            <span className="font-mono text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300">
              {selectedModel.layers.length} Layers
            </span>
          </div>

          {/* Animated Stack Visualization */}
          <div className="space-y-2.5">
            {selectedModel.layers.map((layer, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border flex items-center justify-between transition-transform duration-300 hover:translate-x-1 ${layer.color}`}
              >
                <div>
                  <div className="font-bold text-xs sm:text-sm">{layer.name}</div>
                  <div className="text-[11px] opacity-80">{layer.role}</div>
                </div>
                <div className="font-mono text-xs font-semibold opacity-70">
                  L{selectedModel.layers.length - idx}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Silicon Physical Boundary</span>
            <span className="font-mono">x86_64 / ARM64</span>
          </div>
        </div>

        {/* Right Column: Performance Specs & Tradeoffs (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
          <div>
            <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
              Architecture Analysis
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedModel.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {selectedModel.bestFor}
            </p>
          </div>

          {/* KPIs Strip with Tabular Numerals (§1.D) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Hypervisor Overhead</span>
              </div>
              <div className="font-bold text-sm font-mono text-slate-900 dark:text-white">
                {selectedModel.overheadRating}
              </div>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Server className="w-3.5 h-3.5 text-sky-500" />
                <span>Cold Boot Latency</span>
              </div>
              <div className="font-bold text-sm font-mono tabular-nums text-slate-900 dark:text-white">
                {selectedModel.bootTime}
              </div>
            </div>

            <div className="col-span-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Shield className="w-3.5 h-3.5 text-emerald-500" />
                <span>Isolation Boundary</span>
              </div>
              <div className="font-medium text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {selectedModel.isolationLevel}
              </div>
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="space-y-3 pt-2">
            <div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1.5">
                Key Advantages
              </span>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {selectedModel.pros.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-1.5">
                Engineering Limitations
              </span>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {selectedModel.cons.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <X className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Comparative Specification Matrix Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Cross-Technology Architecture Comparison Matrix
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Summary of trade-offs across all primary computing virtualization approaches
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5 font-semibold">Virtualization Paradigm</th>
                <th className="p-3.5 font-semibold">Typical Systems</th>
                <th className="p-3.5 font-semibold">Overhead</th>
                <th className="p-3.5 font-semibold">Boot Latency</th>
                <th className="p-3.5 font-semibold">PCIe Passthrough</th>
                <th className="p-3.5 font-semibold">Kernel Isolation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <td className="p-3.5 font-semibold text-slate-900 dark:text-white">Type-1 Hypervisor</td>
                <td className="p-3.5 font-mono">Proxmox, ESXi, KVM</td>
                <td className="p-3.5 font-mono tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">1 - 3%</td>
                <td className="p-3.5 font-mono tabular-nums">10 - 25s</td>
                <td className="p-3.5 text-emerald-600 font-semibold">Native Hardware (IOMMU)</td>
                <td className="p-3.5">Dedicated Guest Kernel</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <td className="p-3.5 font-semibold text-slate-900 dark:text-white">OS Containers</td>
                <td className="p-3.5 font-mono">Docker, Podman, LXC</td>
                <td className="p-3.5 font-mono tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">&lt; 1%</td>
                <td className="p-3.5 font-mono tabular-nums">150 - 500ms</td>
                <td className="p-3.5 text-slate-500">Shared (/dev/nvidia*)</td>
                <td className="p-3.5">Shared Host Kernel</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <td className="p-3.5 font-semibold text-slate-900 dark:text-white">MicroVMs</td>
                <td className="p-3.5 font-mono">Firecracker, Cloud-Hyp</td>
                <td className="p-3.5 font-mono tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">1 - 2%</td>
                <td className="p-3.5 font-mono tabular-nums">5 - 10ms</td>
                <td className="p-3.5 text-slate-400">Emulated VirtIO</td>
                <td className="p-3.5">Minimal Dedicated Kernel</td>
              </tr>
              <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <td className="p-3.5 font-semibold text-slate-900 dark:text-white">Type-2 Hypervisor</td>
                <td className="p-3.5 font-mono">VirtualBox, Workstation</td>
                <td className="p-3.5 font-mono tabular-nums text-amber-600 dark:text-amber-400 font-medium">5 - 10%</td>
                <td className="p-3.5 font-mono tabular-nums">20 - 45s</td>
                <td className="p-3.5 text-rose-500">Emulated only</td>
                <td className="p-3.5">Host Mediated Ring 3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
