import { VirtualizationModel } from '../types';

export const VIRTUALIZATION_MODELS: VirtualizationModel[] = [
  {
    id: 'type1-hypervisor',
    title: 'Type-1 Hypervisor (Bare-Metal)',
    subtitle: 'Proxmox VE, VMware ESXi, XCP-ng, KVM',
    layers: [
      { name: 'Guest Applications & Binaries', role: 'Isolated user workloads', color: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/30' },
      { name: 'Guest Operating System (Full Kernel)', role: 'Each VM owns dedicated OS kernel', color: 'bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/30' },
      { name: 'Virtual Hardware (vCPU, vRAM, vNIC)', role: 'Hardware abstraction layer', color: 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-500/30' },
      { name: 'Type-1 Hypervisor Kernel', role: 'Runs directly on physical motherboard silicon', color: 'bg-violet-500/20 text-violet-800 dark:text-violet-300 border-violet-500/30' },
      { name: 'Physical Server Hardware (x86 CPU, RAM, NVMe)', role: 'Underlying hardware infrastructure', color: 'bg-slate-500/20 text-slate-800 dark:text-slate-300 border-slate-500/30' },
    ],
    overheadRating: 'Minimal (1-3%)',
    bootTime: '10 - 25 seconds',
    isolationLevel: 'Hardware-Enforced (Ring -1 Root VMX)',
    bestFor: 'Homelabs, enterprise private clouds, running multiple diverse operating systems (Windows, Linux, BSD) simultaneously on one physical server with GPU passthrough.',
    pros: [
      'Near-native bare metal CPU execution using Intel VT-x / AMD-V hardware instructions',
      'PCIe device passthrough allows VMs to have exclusive raw access to discrete GPUs or NVMe controllers',
      'No host OS overhead or desktop background interference',
    ],
    cons: [
      'Requires dedicating fixed chunks of RAM to each virtual machine',
      'Higher initial configuration curve than desktop virtualization',
    ],
  },
  {
    id: 'containers',
    title: 'OS-Level Containerization',
    subtitle: 'Docker, Podman, LXC, Kubernetes',
    layers: [
      { name: 'Containerized Application Code & Libs', role: 'Self-contained dependencies only', color: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/30' },
      { name: 'Container Engine (Docker Daemon / containerd)', role: 'Manages namespaces, cgroups, and overlays', color: 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/30' },
      { name: 'Host Linux Kernel (Shared)', role: 'Single shared kernel executes all system calls', color: 'bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/30' },
      { name: 'Host Operating System & Storage', role: 'Underlying Linux host', color: 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-500/30' },
      { name: 'Physical Hardware', role: 'Underlying server infrastructure', color: 'bg-slate-500/20 text-slate-800 dark:text-slate-300 border-slate-500/30' },
    ],
    overheadRating: 'Near Zero (<1%)',
    bootTime: '150 - 500 milliseconds',
    isolationLevel: 'Process & Namespace Level (cgroups, chroot, seccomp)',
    bestFor: 'Microservices, web servers, self-hosted applications, scalable CI/CD pipelines, and high-density service hosting where thousands of containers share one system.',
    pros: [
      'Incredible density: run 50+ containers on a modest 8GB RAM mini PC',
      'Sub-second instant container starts and stops',
      'Dynamic memory allocation (containers only consume RAM currently in active use)',
    ],
    cons: [
      'Cannot run non-Linux OS kernels (e.g., cannot run Windows NT kernel natively on Linux)',
      'Shared kernel means kernel vulnerabilities could theoretically escape if unpatched',
    ],
  },
  {
    id: 'type2-hypervisor',
    title: 'Type-2 Hypervisor (Hosted)',
    subtitle: 'VirtualBox, VMware Workstation, Parallels',
    layers: [
      { name: 'Guest Applications & Tools', role: 'Virtual machine apps', color: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/30' },
      { name: 'Guest Operating System Kernel', role: 'Full isolated guest kernel', color: 'bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/30' },
      { name: 'Type-2 Hypervisor Software Application', role: 'Software app installed like standard program', color: 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/30' },
      { name: 'Host Operating System (Windows 11 / macOS / Ubuntu)', role: 'Host OS mediates all system calls', color: 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-500/30' },
      { name: 'Physical Hardware', role: 'Host laptop or desktop hardware', color: 'bg-slate-500/20 text-slate-800 dark:text-slate-300 border-slate-500/30' },
    ],
    overheadRating: 'Moderate (5-10%)',
    bootTime: '20 - 45 seconds',
    isolationLevel: 'Software-Mediated Virtual Machine',
    bestFor: 'Testing untrusted software on a personal desktop or laptop, quick OS trials, legacy app compatibility without repartitioning hard drives.',
    pros: [
      'Easy installation via standard .exe or .dmg installer inside your existing desktop',
      'Convenient drag-and-drop file sharing and shared clipboard with desktop host',
    ],
    cons: [
      'Heavy double-buffering latency: all I/O must travel through the host OS scheduler',
      'Lacks direct PCIe passthrough efficiency for high-end GPU compute',
    ],
  },
  {
    id: 'microvm',
    title: 'MicroVM Architecture',
    subtitle: 'AWS Firecracker, Cloud Hypervisor',
    layers: [
      { name: 'Serverless Function / Container Task', role: 'Ephemeral compute workload', color: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/30' },
      { name: 'Stripped Minimalist Linux Kernel', role: 'Only contains essential network and block drivers', color: 'bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/30' },
      { name: 'Firecracker Minimal VMM (Rust-based)', role: 'No legacy PCI devices, no IDE emulation', color: 'bg-rose-500/20 text-rose-800 dark:text-rose-300 border-rose-500/30' },
      { name: 'KVM Linux Host Kernel', role: 'Hardware-accelerated Linux kernel', color: 'bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border-indigo-500/30' },
      { name: 'Physical Cloud Server Hardware', role: 'Hyperscale datacenter nodes', color: 'bg-slate-500/20 text-slate-800 dark:text-slate-300 border-slate-500/30' },
    ],
    overheadRating: 'Minimal (1-3%)',
    bootTime: '5 - 10 milliseconds',
    isolationLevel: 'Hardware Hypervisor Boundary',
    bestFor: 'Serverless computing (AWS Lambda), untrusted multi-tenant code execution, secure cloud sandbox environments.',
    pros: [
      'Brings the strict hardware isolation of a full VM with the boot speed of a Docker container (5ms!)',
      'Written in memory-safe Rust with stripped attack surface (only 5 emulated devices)',
    ],
    cons: [
      'Designed exclusively for headless cloud workloads; no GUI or desktop support',
      'Requires modern Linux host with /dev/kvm access',
    ],
  },
];
