import { CheatsheetCommand } from '../types';

export const CHEATSHEETS: CheatsheetCommand[] = [
  // Docker
  {
    id: 'docker-1',
    category: 'Docker',
    command: 'docker compose up -d --remove-orphans',
    description: 'Launch all containers defined in docker-compose.yml in detached background mode and clean up decommissioned service containers.',
    example: 'docker compose up -d --remove-orphans',
    tags: ['compose', 'up', 'daemon'],
  },
  {
    id: 'docker-2',
    category: 'Docker',
    command: 'docker logs -f --tail 100 <container_name>',
    description: 'Follow streaming live logs from a specific container with the last 100 lines visible on attachment.',
    example: 'docker logs -f --tail 100 caddy-proxy',
    tags: ['logs', 'debugging', 'tail'],
  },
  {
    id: 'docker-3',
    category: 'Docker',
    command: 'docker system prune -a --volumes',
    description: 'Reclaim disk space by purging all stopped containers, unused networks, dangling images, and anonymous volumes.',
    example: 'docker system prune -a --volumes -f',
    tags: ['cleanup', 'storage', 'prune'],
  },
  {
    id: 'docker-4',
    category: 'Docker',
    command: 'docker exec -it <container_name> /bin/sh',
    description: 'Open an interactive shell session inside a running Alpine or Debian-based container.',
    example: 'docker exec -it vaultwarden /bin/sh',
    tags: ['exec', 'shell', 'debug'],
  },

  // Linux
  {
    id: 'linux-1',
    category: 'Linux',
    command: 'journalctl -u <service_name> -f -n 50',
    description: 'Inspect live systemd journal logs for a background service daemon with real-time follow.',
    example: 'journalctl -u sshd -f -n 50',
    tags: ['systemd', 'logs', 'sysadmin'],
  },
  {
    id: 'linux-2',
    category: 'Linux',
    command: 'ss -tulpn',
    description: 'List all open TCP and UDP listening ports with numeric ports and associated process names.',
    example: 'sudo ss -tulpn | grep 11434',
    tags: ['networking', 'ports', 'firewall'],
  },
  {
    id: 'linux-3',
    category: 'Linux',
    command: 'rsync -avzP --exclude "node_modules" source/ user@remote:/dest/',
    description: 'Synchronize files over SSH with archive permissions, compression, human progress, and exclusions.',
    example: 'rsync -avzP src/ deploy@192.168.1.100:/opt/app/',
    tags: ['rsync', 'backup', 'file-transfer'],
  },
  {
    id: 'linux-4',
    category: 'Linux',
    command: 'tar -czvf archive.tar.gz /path/to/directory',
    description: 'Compress a folder into a gzip-compressed tarball archive.',
    example: 'tar -czvf backup-oct2026.tar.gz ~/homelab',
    tags: ['tar', 'compression', 'archive'],
  },
  {
    id: 'linux-5',
    category: 'Linux',
    command: 'df -hT --exclude-type=squashfs --exclude-type=tmpfs',
    description: 'Display disk usage across real physical filesystems formatted in human-readable gigabytes.',
    example: 'df -hT',
    tags: ['disk', 'storage', 'sysadmin'],
  },

  // Windows WSL
  {
    id: 'wsl-1',
    category: 'Windows WSL',
    command: 'wsl --list --verbose',
    description: 'Display all installed WSL distributions, their running states, and WSL version (1 vs 2).',
    example: 'wsl -l -v',
    tags: ['wsl', 'status', 'distro'],
  },
  {
    id: 'wsl-2',
    category: 'Windows WSL',
    command: 'wsl --shutdown',
    description: 'Immediately terminate all running WSL2 virtual machines and flush memory back to the Windows host.',
    example: 'wsl --shutdown',
    tags: ['memory', 'restart', 'stop'],
  },
  {
    id: 'wsl-3',
    category: 'Windows WSL',
    command: 'wsl --export <Distro> <Path\\backup.tar>',
    description: 'Create an exact tarball snapshot backup of an entire Linux distribution for instant restoration.',
    example: 'wsl --export Ubuntu-24.04 D:\\WSL_Backups\\ubuntu_snap.tar',
    tags: ['backup', 'snapshot', 'export'],
  },

  // Git
  {
    id: 'git-1',
    category: 'Git',
    command: 'git log --oneline --graph --decorate --all',
    description: 'View a beautiful terminal ASCII branch visualization across all local and remote branches.',
    example: 'git log --oneline --graph --decorate --all',
    tags: ['log', 'branches', 'visual'],
  },
  {
    id: 'git-2',
    category: 'Git',
    command: 'git reset --soft HEAD~1',
    description: 'Undo the most recent commit while keeping all modified file changes staged in your working index.',
    example: 'git reset --soft HEAD~1',
    tags: ['undo', 'commit', 'reset'],
  },
  {
    id: 'git-3',
    category: 'Git',
    command: 'git stash push -m "work-in-progress" && git stash pop',
    description: 'Temporarily shelve dirty changes with a descriptive label and re-apply them cleanly.',
    example: 'git stash push -m "temp fix"',
    tags: ['stash', 'branching'],
  },

  // Ollama AI
  {
    id: 'ollama-1',
    category: 'Ollama AI',
    command: 'ollama run <model_name>',
    description: 'Download (if missing) and start an interactive REPL chat session with a local language model.',
    example: 'ollama run llama3.1:8b',
    tags: ['llm', 'chat', 'inference'],
  },
  {
    id: 'ollama-2',
    category: 'Ollama AI',
    command: 'ollama ps',
    description: 'Show which models are currently loaded in GPU VRAM and how much memory they are consuming.',
    example: 'ollama ps',
    tags: ['vram', 'gpu', 'monitoring'],
  },
  {
    id: 'ollama-3',
    category: 'Ollama AI',
    command: 'ollama create <name> -f ./Modelfile',
    description: 'Compile a custom model with embedded system prompt persona and custom temperature parameters.',
    example: 'ollama create codegen-bot -f ./Modelfile',
    tags: ['modelfile', 'custom', 'agent'],
  },

  // Systemd
  {
    id: 'systemd-1',
    category: 'Systemd',
    command: 'sudo systemctl daemon-reload',
    description: 'Inform systemd to re-scan `/etc/systemd/system/` for newly created or modified unit files.',
    example: 'sudo systemctl daemon-reload',
    tags: ['reload', 'services', 'daemon'],
  },
  {
    id: 'systemd-2',
    category: 'Systemd',
    command: 'systemctl list-timers --all',
    description: 'Inspect all scheduled systemd timers, their next trigger times, and the services they execute.',
    example: 'systemctl list-timers',
    tags: ['cron', 'automation', 'timers'],
  },
];
