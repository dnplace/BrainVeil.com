import { Tutorial } from '../types';

export const TUTORIALS: Tutorial[] = [
  {
    id: 'ai-ollama-local-llm',
    slug: 'local-llm-ollama-open-webui',
    title: 'Deploying Local Large Language Models with Ollama and Open-WebUI',
    summary: 'Set up completely private, offline, high-throughput LLM inference on your local GPU using Ollama, customize system prompts with Modelfiles, and connect a self-hosted chat interface.',
    category: 'ai',
    categoryLabel: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    readTimeMinutes: 12,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/topic_local_ai_neural_1793303782368.jpg',
    tags: ['Ollama', 'Llama 3', 'Local AI', 'Docker', 'GPU Acceleration', 'CUDA'],
    prerequisites: ['Basic terminal/command-line proficiency', 'NVIDIA GPU (6GB+ VRAM recommended) or Apple Silicon', 'Docker installed (for WebUI)'],
    overview: 'Running large language models locally eliminates API costs, ensures zero data egress, and provides uninterrupted access without rate limits. In this guide, you will install Ollama, configure systemd daemon service flags, download quantized GGUF weights, engineer custom Modelfiles with structured system prompts, and launch a full-featured ChatGPT-like UI in Docker.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Install Ollama and Verify GPU Acceleration',
        durationMinutes: 3,
        content: 'Ollama compiles high-performance llama.cpp binaries optimized for your exact CPU instruction sets (AVX-512) and GPU acceleration backends (CUDA or Metal). First, run the installation script and inspect GPU compute compatibility.',
        terminalCommand: 'curl -fsSL https://ollama.com/install.sh | sh',
        code: {
          language: 'bash',
          filename: 'terminal.sh',
          code: `# Verify Ollama binary installation and version
ollama --version

# Check if NVIDIA GPU is detected with compute capability
nvidia-smi

# Check Ollama systemd background service status
systemctl status ollama.service`,
        },
        callout: {
          type: 'tip',
          title: 'VRAM Sizing Rule of Thumb',
          content: 'An 8B parameter model quantized at Q4_K_M consumes roughly 4.8 GB of VRAM for weights plus 1.5 GB for 4k context window KV cache. An RTX 3060/4060 (12GB/8GB) handles 8B models at 40-75 tokens/sec.',
        },
        keyTakeaways: ['Install via official shell script', 'Confirm GPU driver readiness via nvidia-smi', 'Ensure ollama daemon is running on port 11434'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Pull and Run Your First Optimized Model',
        durationMinutes: 3,
        content: 'Ollama manages models similar to Docker images. Let us pull Llama 3.1 8B Instruct and test interactive generation directly in your shell.',
        terminalCommand: 'ollama run llama3.1:8b',
        code: {
          language: 'bash',
          filename: 'run_model.sh',
          code: `# Pull model weights without starting chat
ollama pull llama3.1:8b

# Inspect downloaded weights, quantization level and parameter count
ollama list

# Test single-prompt output piped through CLI
echo "Explain the difference between L1, L2, and L3 CPU cache in 2 sentences." | ollama run llama3.1:8b`,
        },
        callout: {
          type: 'arch',
          title: 'Quantization Formats',
          content: 'Q4_K_M uses 4-bit medium quantization with negligible perplexity loss compared to 16-bit float, cutting memory footprint by 72% while doubling memory bandwidth throughput.',
        },
        keyTakeaways: ['Use ollama pull for non-interactive downloads', 'ollama list shows parameter scale and size on disk'],
      },
      {
        id: 'step-3',
        title: 'Step 3: Craft Custom AI Agents with Modelfiles',
        durationMinutes: 3,
        content: 'A Modelfile allows you to customize the temperature, context window size, stop tokens, and system persona to create specialized assistants (e.g., a Senior Linux Kernel Reviewer).',
        code: {
          language: 'dockerfile',
          filename: 'Modelfile',
          code: `FROM llama3.1:8b

# Set temperature (lower = more deterministic for code)
PARAMETER temperature 0.2
PARAMETER num_ctx 8192
PARAMETER stop "<|eot_id|>"

# Define specialized system persona
SYSTEM """
You are an expert Linux Systems Engineer and Kernel Diagnostic Specialist.
Provide precise shell commands, configuration snippets, and architecture diagrams.
Always mention safety caveats before destructive operations like dd or mkfs.
"""`,
        },
        callout: {
          type: 'note',
          title: 'Building Your Custom Model',
          content: 'Compile your Modelfile by running: `ollama create sysadmin-bot -f ./Modelfile`. You can then call `ollama run sysadmin-bot`.',
        },
        keyTakeaways: ['Modelfile defines parameters and permanent system prompts', 'Custom models appear instantly in ollama list'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Launch Open-WebUI with Docker and Host GPU Binding',
        durationMinutes: 3,
        content: 'Open-WebUI delivers a responsive, self-hosted web front-end supporting document RAG, conversation branching, model switching, and voice input.',
        code: {
          language: 'yaml',
          filename: 'docker-compose.yml',
          code: `services:
  open-webui:
    image: ghcr.io/open-webui/open-webui:main
    container_name: open-webui
    restart: unless-stopped
    ports:
      - "3000:8080"
    extra_hosts:
      - "host.docker.internal:host-gateway"
    environment:
      - OLLAMA_BASE_URL=http://host.docker.internal:11434
      - WEBUI_SECRET_KEY=generate_a_random_32char_key
    volumes:
      - open-webui-data:/app/backend/data

volumes:
  open-webui-data:`,
        },
        callout: {
          type: 'warning',
          title: 'Network Bridging Note',
          content: 'The `host.docker.internal:host-gateway` directive allows the Docker container to communicate directly with Ollama running natively on the host OS port 11434.',
        },
        keyTakeaways: ['Deploy Open-WebUI via Docker Compose', 'Connect to host-level Ollama service without exposing ports to public internet'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the default port Ollama uses for its local HTTP REST API?',
        options: ['8080', '11434', '5000', '9090'],
        correctAnswer: 1,
        explanation: 'Ollama serves its API and webhooks on TCP port 11434 by default (http://localhost:11434).',
      },
      {
        id: 'q2',
        question: 'Which file format do Ollama and llama.cpp rely on for model weights and quantization?',
        options: ['Safetensors', 'GGUF', 'ONNX', 'PyTorch .pth'],
        correctAnswer: 1,
        explanation: 'GGUF (GPT-Generated Unified Format) is the standardized binary format for CPU/GPU quantized inference in llama.cpp and Ollama.',
      },
      {
        id: 'q3',
        question: 'Why is Q4_K_M quantization preferred for consumer GPU inference?',
        options: [
          'It provides 100% loss-free encryption',
          'It slashes VRAM usage by over 70% with negligible loss in text generation quality',
          'It allows running models without any CPU memory',
          'It disables temperature sampling',
        ],
        correctAnswer: 1,
        explanation: '4-bit quantization reduces memory bandwidth pressure and fits 8B models into 6-8GB VRAM with near-FP16 benchmark accuracy.',
      },
    ],
  },
  {
    id: 'linux-server-hardening',
    slug: 'hardening-linux-production-servers',
    title: 'Hardening Linux Production Servers: SSH, UFW, and Fail2ban',
    summary: 'Lock down your Ubuntu or Debian cloud server against automated brute-force attacks, port scans, and unauthorized privilege escalation.',
    category: 'linux',
    categoryLabel: 'Linux Administration',
    difficulty: 'Intermediate',
    readTimeMinutes: 14,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/hero_computing_lab_1793303781977.jpg',
    tags: ['Security', 'Ubuntu', 'SSH', 'Firewall', 'UFW', 'Fail2ban', 'SysAdmin'],
    prerequisites: ['A running Linux server (Ubuntu 22.04/24.04 or Debian 12)', 'Root or sudo access'],
    overview: 'Public-facing cloud instances receive thousands of automated dictionary attacks every hour. Securing a Linux server begins with modern Ed25519 cryptographic key authentication, disabling root login, implementing strict firewall rate-limiting with UFW, and configuring Fail2ban to ban aggressive IP addresses dynamically.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Generate Modern Ed25519 SSH Keys and Enforce Key-Only Auth',
        durationMinutes: 4,
        content: 'Ed25519 is faster and cryptographically stronger than RSA 2048/4096. Generate the keypair on your local machine and copy the public key to the server.',
        terminalCommand: 'ssh-keygen -t ed25519 -C "admin@techtutorials.net"',
        code: {
          language: 'bash',
          filename: 'local_setup.sh',
          code: `# Generate key on local machine
ssh-keygen -t ed25519 -C "server-admin-key"

# Copy public key to remote server
ssh-copy-id -i ~/.ssh/id_ed25519.pub sysadmin@your-server-ip`,
        },
        callout: {
          type: 'warning',
          title: 'Crucial: Never Close Your Current Terminal',
          content: 'Keep your existing SSH session open in one terminal while testing newly applied configurations in a secondary terminal window to avoid locking yourself out!',
        },
        keyTakeaways: ['Use Ed25519 elliptic curve keys over legacy RSA', 'Verify key-based login works before disabling password fallback'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Hardening the OpenSSH Daemon (sshd_config)',
        durationMinutes: 4,
        content: 'Edit `/etc/ssh/sshd_config.d/99-hardened.conf` to disable root login, turn off password authentication, and limit authentication attempts.',
        code: {
          language: 'ini',
          filename: '/etc/ssh/sshd_config.d/99-hardened.conf',
          code: `# /etc/ssh/sshd_config.d/99-hardened.conf
# Move SSH to an alternative port (optional but cuts 95% of noise)
Port 2222

# Security baselines
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
PermitEmptyPasswords no
MaxAuthTries 3
LoginGraceTime 30
X11Forwarding no
ClientAliveInterval 300
ClientAliveCountMax 2`,
        },
        callout: {
          type: 'tip',
          title: 'Testing SSH Syntax Before Reloading',
          content: 'Always run `sshd -t` before restarting the service. If there are syntax errors, it will print line numbers instead of silently failing.',
        },
        keyTakeaways: ['Use drop-in configuration files in sshd_config.d/', 'Disable root login directly over SSH', 'Enforce PubkeyAuthentication only'],
      },
      {
        id: 'step-3',
        title: 'Step 3: Configure UFW (Uncomplicated Firewall) with Rate Limiting',
        durationMinutes: 3,
        content: 'UFW wraps iptables/nftables with an intuitive rule system. Deny all incoming traffic by default, permit established outgoing traffic, and apply connection rate limiting on your SSH port.',
        code: {
          language: 'bash',
          filename: 'ufw_setup.sh',
          code: `# Set default firewall policies
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Allow custom SSH port with rate-limiting (blocks IPs with >6 connections in 30s)
sudo ufw limit 2222/tcp comment 'Hardened SSH'

# Allow standard HTTP and HTTPS
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'

# Enable firewall and inspect active rules
sudo ufw enable
sudo ufw status verbose`,
        },
        callout: {
          type: 'arch',
          title: 'The "limit" Directive',
          content: '`ufw limit` monitors connection attempts and automatically drops packets from an IP address if it attempts 6 or more connections within a 30-second window.',
        },
        keyTakeaways: ['Default deny incoming is the fundamental rule of perimeter security', 'Always specify the exact port opened in sshd_config before enabling UFW'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Install and Tune Fail2ban with Recidive Jail',
        durationMinutes: 3,
        content: 'Fail2ban scans system log files (auth.log) and writes temporary nftables/iptables drop rules for IP addresses that exhibit repeated failed authentication attempts.',
        code: {
          language: 'ini',
          filename: '/etc/fail2ban/jail.local',
          code: `[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 4
banaction = ufw

[sshd]
enabled = true
port = 2222
logpath = %(sshd_log)s
backend = systemd

# Permanent ban for repeat offenders
[recidive]
enabled = true
logpath = /var/log/fail2ban.log
bantime = 1w
findtime = 1d
maxretry = 3`,
        },
        callout: {
          type: 'tip',
          title: 'Inspect Active Banned IPs',
          content: 'Run `sudo fail2ban-client status sshd` to inspect real-time banned IP statistics and unban test addresses.',
        },
        keyTakeaways: ['Configure jail.local rather than modifying jail.conf directly', 'Enable the recidive jail to issue week-long bans to repeat scanners'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which OpenSSH directive prevents attackers from logging in directly as the root superuser?',
        options: ['PermitRootLogin no', 'RootAccess disabled', 'AllowUsers non-root', 'DisallowSuperuser yes'],
        correctAnswer: 0,
        explanation: 'PermitRootLogin no forces administrative users to connect via an unprivileged account and elevate permissions via sudo.',
      },
      {
        id: 'q2',
        question: 'What is the command to safely test your SSH configuration syntax before restarting sshd?',
        options: ['sshd --dry-run', 'sshd -t', 'ssh-check', 'service ssh test'],
        correctAnswer: 1,
        explanation: 'sshd -t (test mode) checks the configuration file for correct syntax and sanity without restarting the daemon.',
      },
    ],
  },
  {
    id: 'windows-wsl2-gpu-guide',
    slug: 'mastering-windows-11-wsl2-gpu',
    title: 'Mastering Windows 11 WSL2 with GUI Apps and NVIDIA CUDA',
    summary: 'Transform Windows 11 into a top-tier Linux development workstation with native GUI rendering, systemd integration, and zero-overhead GPU passthrough.',
    category: 'windows',
    categoryLabel: 'Windows 11',
    difficulty: 'Intermediate',
    readTimeMinutes: 10,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/hero_computing_lab_1793303781977.jpg',
    tags: ['Windows 11', 'WSL2', 'CUDA', 'Docker', 'Linux', 'PowerToys'],
    prerequisites: ['Windows 11 Build 22000 or newer', 'NVIDIA GPU driver installed on Windows host'],
    overview: 'Windows Subsystem for Linux 2 runs a real Linux kernel inside a lightweight Hyper-V utility VM with direct direct-memory-access (DMA) to your graphics card. You get native bash scripting, Docker containers at full speed, Linux GUI windows on your Windows desktop, and PyTorch CUDA training without dual-booting.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Install WSL2 and Ubuntu with Systemd Support',
        durationMinutes: 2,
        content: 'Modern Windows 11 installs the entire WSL virtualization stack with a single PowerShell command.',
        terminalCommand: 'wsl --install -d Ubuntu-24.04',
        code: {
          language: 'powershell',
          filename: 'PowerShell (Admin)',
          code: `# Install WSL with latest Ubuntu LTS release
wsl --install -d Ubuntu-24.04

# Verify installed distributions and kernel version
wsl --list --verbose

# Update WSL kernel to latest release
wsl --update`,
        },
        callout: {
          type: 'note',
          title: 'Systemd is Enabled by Default',
          content: 'Modern WSL2 distributions ship with systemd enabled in `/etc/wsl.conf`, enabling native `systemctl` commands and daemons.',
        },
        keyTakeaways: ['Single command wsl --install configures Hyper-V hypervisor automatically', 'Distros run as WSL version 2 with full Linux kernel'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Configure .wslconfig for RAM and CPU Optimization',
        durationMinutes: 3,
        content: 'By default, WSL2 can consume up to 50% of total host RAM. Create `%USERPROFILE%\\.wslconfig` to set precise resource boundaries and prevent Windows memory starvation.',
        code: {
          language: 'ini',
          filename: 'C:\\Users\\<Username>\\.wslconfig',
          code: `[wsl2]
# Allocate 16GB of host RAM to Linux VM
memory=16GB

# Assign 8 physical CPU cores
processors=8

# Enable mirrored networking mode for identical localhost binding
networkingMode=mirrored

# Automatically reclaim unused VM memory back to Windows
autoMemoryReclaim=gradual

[experimental]
autoProxy=true
sparseVhd=true`,
        },
        callout: {
          type: 'tip',
          title: 'sparseVhd Feature',
          content: 'Setting `sparseVhd=true` ensures the WSL2 virtual disk automatically shrinks when you delete large files inside Linux, saving host disk space.',
        },
        keyTakeaways: ['Limit VM memory consumption via .wslconfig', 'Enable mirrored networking for seamless localhost port sharing'],
      },
      {
        id: 'step-3',
        title: 'Step 3: Verify NVIDIA CUDA Acceleration Inside Linux',
        durationMinutes: 3,
        content: 'With the Windows NVIDIA driver installed, the WSL2 kernel mounts `/usr/lib/wsl/lib` automatically. Do NOT install the Linux NVIDIA display driver inside WSL—only the CUDA toolkit.',
        code: {
          language: 'bash',
          filename: 'ubuntu_terminal.sh',
          code: `# Inspect GPU inside Ubuntu WSL2
nvidia-smi

# Test PyTorch GPU detection in Python
python3 -c "import torch; print('CUDA Available:', torch.cuda.is_available()); print('Device:', torch.cuda.get_device_name(0))"`,
        },
        callout: {
          type: 'warning',
          title: 'Do Not Install Linux Display Drivers',
          content: 'Installing the standard `.run` or `apt install nvidia-driver-xxx` inside WSL will break the direct link to the host driver. Only install `cuda-toolkit`.',
        },
        keyTakeaways: ['WSL2 shares the Windows GPU driver via libdxcore', 'PyTorch and TensorFlow access GPU directly with zero virtualization overhead'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Running Linux GUI Applications with WSLg',
        durationMinutes: 2,
        content: 'WSLg uses Wayland and Weston with RDP RAIL to project Linux GUI windows directly onto your Windows desktop with hardware acceleration.',
        terminalCommand: 'sudo apt update && sudo apt install -y gedit && gedit',
        code: {
          language: 'bash',
          filename: 'wslg_test.sh',
          code: `# Install graphic benchmark and text editor
sudo apt install -y mesa-utils gedit

# Run hardware-accelerated OpenGL test
glxgears`,
        },
        callout: {
          type: 'tip',
          title: 'Linux Apps in Windows Start Menu',
          content: 'Installed Linux GUI apps automatically generate shortcut icons in the Windows 11 Start Menu under an "Ubuntu" folder.',
        },
        keyTakeaways: ['WSLg requires zero X-Server configuration', 'GUI apps feature native Windows window borders, shadows, and snapping'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Where should the global .wslconfig file be placed to control WSL2 resource allocation?',
        options: [
          '/etc/wslconfig inside Ubuntu',
          'C:\\Windows\\System32\\wsl.conf',
          'C:\\Users\\<Username>\\.wslconfig on the Windows host',
          'Inside the Hyper-V manager settings only',
        ],
        correctAnswer: 2,
        explanation: 'The global .wslconfig file is evaluated on the Windows host in the user profile directory (`%USERPROFILE%\\.wslconfig`).',
      },
    ],
  },
  {
    id: 'docker-homelab-caddy-ssl',
    slug: 'docker-homelab-compose-caddy-ssl',
    title: 'Building a Production-Grade Docker Homelab with Caddy Auto-HTTPS',
    summary: 'Architect a clean, self-hosted container infrastructure with isolated bridge networks, persistent volumes, and automated Let\'s Encrypt certificates.',
    category: 'virtualization',
    categoryLabel: 'Virtualization & Containers',
    difficulty: 'Intermediate',
    readTimeMinutes: 15,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/topic_virtualization_cluster_1793303781964.jpg',
    tags: ['Docker', 'Docker Compose', 'Caddy', 'Self-Hosting', 'Reverse Proxy', 'SSL/TLS'],
    prerequisites: ['Linux OS or VPS with Docker & Docker Compose installed', 'A domain name with DNS A-records pointed to your server IP'],
    overview: 'Managing multiple self-hosted services (Vaultwarden, Nextcloud, Home Assistant, Gitea) requires a scalable network topology. In this tutorial, you will build an automated reverse proxy architecture using Caddy, Docker custom bridge networks, and immutable Compose stacks with automated SSL certificate renewal.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Docker Network Segmentation and Directory Structure',
        durationMinutes: 4,
        content: 'Never expose database containers or internal APIs to the public network. We create an external `proxy-network` that only the reverse proxy and frontend web services share.',
        terminalCommand: 'docker network create proxy-network',
        code: {
          language: 'bash',
          filename: 'init_homelab.sh',
          code: `# Create shared reverse proxy bridge network
docker network create proxy-network

# Organize directory structure
mkdir -p ~/homelab/{caddy,vaultwarden,uptime-kuma}
cd ~/homelab`,
        },
        callout: {
          type: 'arch',
          title: 'Network Isolation',
          content: 'By attaching only Caddy and the web ports to `proxy-network`, backend database containers (Postgres, Redis) remain completely inaccessible from the outside world.',
        },
        keyTakeaways: ['Segregate frontend routing from backend storage', 'Use explicit Docker named volumes for backups'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Deploy Caddy Web Server with Automatic TLS',
        durationMinutes: 4,
        content: 'Unlike Nginx, Caddy features native automatic HTTPS via Let\'s Encrypt with zero configuration files for certificate renewals, OCSP stapling, and HTTP/3 support.',
        code: {
          language: 'yaml',
          filename: '~/homelab/caddy/docker-compose.yml',
          code: `services:
  caddy:
    image: caddy:2.8-alpine
    container_name: caddy-proxy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
      - "443:443/udp" # HTTP/3 QUIC support
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    networks:
      - proxy-network

networks:
  proxy-network:
    external: true

volumes:
  caddy_data:
  caddy_config:`,
        },
        callout: {
          type: 'tip',
          title: 'Persisting caddy_data',
          content: 'Never omit the `caddy_data` volume! Let\'s Encrypt has strict rate limits. Storing `/data` preserves certificates between container restarts.',
        },
        keyTakeaways: ['Map port 443 UDP for modern HTTP/3 performance', 'Mount Caddyfile as read-only (:ro)'],
      },
      {
        id: 'step-3',
        title: 'Step 3: Define Clean Ingress Routing with Caddyfile',
        durationMinutes: 4,
        content: 'A Caddyfile provides readable virtual host routing with automatic reverse proxy headers and compression.',
        code: {
          language: 'caddy',
          filename: '~/homelab/caddy/Caddyfile',
          code: `{
    email security@yourdomain.com
}

# Vaultwarden (Bitwarden compatible password manager)
passwords.yourdomain.com {
    encode zstd gzip
    reverse_proxy vaultwarden:80 {
        header_up X-Real-IP {remote_host}
    }
}

# Uptime Kuma monitoring dashboard
status.yourdomain.com {
    reverse_proxy uptime-kuma:3001
}`,
        },
        callout: {
          type: 'note',
          title: 'Docker DNS Resolution',
          content: 'Because containers share `proxy-network`, Caddy resolves `vaultwarden:80` using Docker\'s embedded DNS daemon (127.0.0.11)—no hardcoded IP addresses needed!',
        },
        keyTakeaways: ['Caddy requests SSL certificates on boot', 'Docker container names serve as internal hostnames'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Launching Application Stacks',
        durationMinutes: 3,
        content: 'Deploy application services attached to the shared network without publishing host ports.',
        code: {
          language: 'yaml',
          filename: '~/homelab/vaultwarden/docker-compose.yml',
          code: `services:
  vaultwarden:
    image: vaultwarden/server:latest
    container_name: vaultwarden
    restart: unless-stopped
    environment:
      - WEBSOCKET_ENABLED=true
      - SIGNUPS_ALLOWED=false # Close signups after creating your account
    volumes:
      - ./vw-data:/data
    networks:
      - proxy-network

networks:
  proxy-network:
    external: true`,
        },
        callout: {
          type: 'warning',
          title: 'Zero Exposed Host Ports',
          content: 'Notice there is NO `ports:` section in this compose file! Traffic enters exclusively through Caddy on 443, eliminating port conflict headaches.',
        },
        keyTakeaways: ['Internal services do not require published host ports', 'Close public registration once primary admin account is registered'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why is it critical to persist Caddy\'s /data volume in Docker?',
        options: [
          'It stores the web server access logs permanently',
          'It holds issued TLS/SSL certificates and prevents hitting Let\'s Encrypt rate limits on restarts',
          'It contains the Linux kernel binaries',
          'It optimizes container memory consumption',
        ],
        correctAnswer: 1,
        explanation: 'Let\'s Encrypt enforces strict weekly certificate issuance limits. Persisting /data preserves private keys and certs across container rebuilds.',
      },
    ],
  },
  {
    id: 'hardware-pc-building-architecture',
    slug: 'pc-hardware-architecture-assembly-guide',
    title: 'PC Hardware Architecture and Assembly: Socket AM5 & LGA1700',
    summary: 'A definitive engineering-first guide to modern PC building: PCIe lane allocation, memory topology (1DPC vs 2DPC), VRM thermal dissipation, and error-free cable routing.',
    category: 'hardware',
    categoryLabel: 'Computer Hardware',
    difficulty: 'Beginner',
    readTimeMinutes: 18,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/topic_hardware_motherboard_1793303782666.jpg',
    tags: ['PC Building', 'Motherboards', 'DDR5', 'PCIe 5.0', 'CPUs', 'Thermals', 'Power Supplies'],
    prerequisites: ['No prior experience required; screwdriver with magnetic Phillips #2 bit recommended'],
    overview: 'Modern high-performance computer hardware is governed by precise electrical and thermodynamic rules. Building a system requires understanding how CPU direct PCIe lanes interact with chipset buses, why DDR5 memory belongs in slots A2/B2, how to prevent 12VHPWR connector thermal melting, and diagnosing POST codes.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Socket Architecture and CPU Installation',
        durationMinutes: 4,
        content: 'Both AMD AM5 and Intel LGA1700/1851 utilize Land Grid Array (LGA) sockets where the fragile gold-plated contact pins reside on the motherboard rather than the processor.',
        code: {
          language: 'markdown',
          filename: 'checklist.md',
          code: `### Socket AM5 / LGA1700 Golden Rules
1. Inspect the socket under direct light for bent pins before touching the CPU.
2. Locate the golden alignment triangle on the corner of the CPU substrate.
3. Align with the matching embossed triangle on the motherboard socket frame.
4. Drop the CPU vertically into the socket with ZERO lateral force.
5. Lower the retention arm. Significant force is normal; the plastic socket cover pops off automatically.`,
        },
        callout: {
          type: 'warning',
          title: 'Preserve the Plastic Socket Cover',
          content: 'Never discard the black plastic protective socket cover! Motherboard manufacturers strictly reject RMA warranty claims if returned without the socket cover.',
        },
        keyTakeaways: ['Never drag or slide a processor across an LGA socket', 'Keep plastic socket cover for warranty preservation'],
      },
      {
        id: 'step-2',
        title: 'Step 2: DDR5 Memory Channels and 1DPC vs 2DPC Topologies',
        durationMinutes: 4,
        content: 'Modern consumer motherboards utilize "Daisy Chain" memory routing. Running dual-channel DDR5 requires inserting DIMMs into slots A2 and B2 (slots 2 and 4 from the CPU socket).',
        code: {
          language: 'text',
          filename: 'motherboard_slots.txt',
          code: `[CPU SOCKET]
   |
   |-- Slot A1 (Empty)
   |-- Slot A2 [INSERT RAM STICK #1] (Primary Channel A)
   |-- Slot B1 (Empty)
   |-- Slot B2 [INSERT RAM STICK #2] (Primary Channel B)

Why A2/B2?
In Daisy-Chain topology, placing RAM in slots A1 or B1 leaves an open circuit stub
on the copper trace, creating signal reflections (jitter) that crash EXPO / XMP at 6000MHz+.`,
        },
        callout: {
          type: 'arch',
          title: 'Why 2 Sticks are Better Than 4 on DDR5',
          content: 'Running 4 sticks (2DPC - 2 DIMMs Per Channel) dramatically increases capacitive load on the CPU integrated memory controller (IMC), forcing speeds to drop from 6000MHz down to 4800MHz.',
        },
        keyTakeaways: ['Always populate slots 2 and 4 first', 'Two fast 32GB sticks perform significantly better than four 16GB sticks on DDR5'],
      },
      {
        id: 'step-3',
        title: 'Step 3: M.2 NVMe Installation and PCIe Lane Mapping',
        durationMinutes: 5,
        content: 'Your motherboard typically offers multiple M.2 slots. The top slot (M2_1) connects directly to the CPU\'s 16/24 dedicated PCIe lanes with lowest latency.',
        code: {
          language: 'text',
          filename: 'pcie_lane_routing.txt',
          code: `[CPU (24 Dedicated Lanes)]
   |----> 16 Lanes: Primary PCIe 5.0 x16 Slot (Graphics Card)
   |----> 4 Lanes: Primary M.2_1 NVMe Slot (Fastest OS Boot Drive)
   |----> 4 Lanes: DMI / UMI Link to Motherboard Chipset

[CHIPSET]
   |----> Secondary M.2_2, M.2_3 Slots (Shares DMI bandwidth)
   |----> SATA Ports, USB 3.2 Gen 2x2, 2.5GbE LAN, Audio`,
        },
        callout: {
          type: 'tip',
          title: 'Remove the M.2 Heatsink Plastic Film',
          content: 'The #1 cause of thermal throttling on Gen4/Gen5 NVMe SSDs is forgetting to peel the blue protective plastic film from the pre-applied thermal pad under the heatsink!',
        },
        keyTakeaways: ['Install your primary OS drive in the topmost M.2 slot', 'Peel the heatsink thermal pad protective film before fastening'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Power Supply Connections and 12V-2x6 / 12VHPWR Safety',
        durationMinutes: 5,
        content: 'High-power graphics cards (RTX 4070 Ti, 4080, 4090) draw up to 450W through the 16-pin 12VHPWR / 12V-2x6 connector. Improper seating causes terminal resistance and thermal damage.',
        code: {
          language: 'markdown',
          filename: 'psu_checklist.md',
          code: `### 16-Pin Power Connector Golden Checklist
1. Ensure the connector is fully inserted until the latch clicks with ZERO visible gap between the plug and the GPU receptacle.
2. Maintain at least 35mm of straight cable clearance before introducing any 90-degree case bend.
3. Use dedicated PCIe power cables from the PSU; never daisy-chain pigtail splitters for high-power cards.
4. Ensure the 4 small sideband sense pins (S1-S4) are completely engaged.`,
        },
        callout: {
          type: 'warning',
          title: 'Zero Insertion Gap Requirement',
          content: 'Inspect the connector from both sides with a flashlight. If you see even 0.5mm of the terminal housing exposed, the connector is not fully seated.',
        },
        keyTakeaways: ['Listen for the affirmative click on the 16-pin header', 'Avoid tight cable bends near the GPU connector face'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why do motherboard manuals recommend slots A2 and B2 (slots 2 and 4) when installing two DDR5 RAM sticks?',
        options: [
          'Slots 1 and 3 are reserved exclusively for ECC memory',
          'Daisy-chain topology requires populating the physical ends of the signal traces to eliminate signal reflections',
          'Slots 2 and 4 receive higher voltage from the motherboard VRM',
          'It provides better physical clearance for tall CPU tower coolers',
        ],
        correctAnswer: 1,
        explanation: 'In daisy-chain memory trace layout, empty sockets at the end of the line act as open stubs that reflect high-frequency electrical signals and cause instability.',
      },
      {
        id: 'q2',
        question: 'Which M.2 slot provides the lowest latency and highest direct bandwidth to the processor?',
        options: [
          'The bottom slot closest to the front panel audio header',
          'The topmost slot positioned directly between the CPU socket and primary PCIe slot',
          'The slot routed through the secondary SATA multiplexer',
          'Any slot, because all slots connect identically to the southbridge',
        ],
        correctAnswer: 1,
        explanation: 'The topmost M.2 slot connects directly to the CPU\'s dedicated PCIe lanes without traversing the chipset DMI bus bottleneck.',
      },
    ],
  },
  {
    id: 'programming-modern-python-asyncio',
    slug: 'modern-python-asyncio-concurrency',
    title: 'Modern Python 3.12+ Concurrency: Asyncio, Tasks, and High-Throughput Worker Queues',
    summary: 'Master asynchronous Python programming using modern asyncio.TaskGroup, semaphores for rate-limiting, and resilient producer-consumer pipelines.',
    category: 'programming',
    categoryLabel: 'Programming & Software Architecture',
    difficulty: 'Advanced',
    readTimeMinutes: 13,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/hero_computing_lab_1793303781977.jpg',
    tags: ['Python', 'Asyncio', 'Concurrency', 'Backend', 'Web APIs', 'Performance'],
    prerequisites: ['Comfortable with Python syntax and object-oriented programming', 'Understanding of synchronous I/O blocking'],
    overview: 'Asynchronous programming enables a single Python thread to handle tens of thousands of concurrent network connections by relinquishing CPU control while waiting on socket I/O. In Python 3.11+, `asyncio.TaskGroup` replaces `asyncio.gather` with structured concurrency, ensuring no orphaned background tasks when exceptions occur.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Understanding Coroutines vs Blocking Calls',
        durationMinutes: 3,
        content: 'Never call blocking functions (e.g., `requests.get()` or `time.sleep()`) inside an async function. Doing so halts the entire event loop, freezing all concurrent coroutines.',
        code: {
          language: 'python',
          filename: 'coroutine_basics.py',
          code: `import asyncio
import time

# Synchronous blocking (FREEZES THE ENTIRE PROCESS)
# time.sleep(1)

# Asynchronous non-blocking (YIELDS CONTROL TO EVENT LOOP)
async def fetch_telemetry(sensor_id: int) -> dict:
    print(f"Polling sensor {sensor_id}...")
    await asyncio.sleep(0.5) # Simulates network socket wait
    return {"sensor_id": sensor_id, "reading": 23.4}

async def main():
    result = await fetch_telemetry(101)
    print("Received:", result)

if __name__ == "__main__":
    asyncio.run(main())`,
        },
        callout: {
          type: 'warning',
          title: 'Blocking Third-Party Libraries',
          content: 'If you must execute CPU-heavy math or legacy blocking code, offload it to a thread pool via `await asyncio.to_thread(blocking_func, arg1)`.',
        },
        keyTakeaways: ['Use asyncio.run() as the single entrypoint', 'Never execute blocking I/O on the main event loop thread'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Structured Concurrency with TaskGroup in Python 3.11+',
        durationMinutes: 4,
        content: '`asyncio.TaskGroup` provides context-managed structured concurrency. If one child task raises an unhandled exception, all sibling tasks are cancelled immediately, preventing silent resource leaks.',
        code: {
          language: 'python',
          filename: 'task_group_demo.py',
          code: `import asyncio

async def fetch_service_status(service_name: str, latency: float) -> str:
    await asyncio.sleep(latency)
    if service_name == "billing-db":
        raise ConnectionResetError("Database socket severed!")
    return f"{service_name}: OK"

async def main():
    services = [("auth", 0.2), ("billing-db", 0.4), ("gateway", 0.1)]
    
    try:
        async with asyncio.TaskGroup() as tg:
            tasks = [
                tg.create_task(fetch_service_status(name, lat))
                for name, lat in services
            ]
        # When exiting block successfully, all results are ready
        for t in tasks:
            print(t.result())
    except* ConnectionResetError as eg:
        # Python 3.11+ ExceptionGroup handling
        print(f"Handled structured error: {eg.exceptions}")

asyncio.run(main())`,
        },
        callout: {
          type: 'arch',
          title: 'Structured Concurrency Guarantee',
          content: 'Unlike `asyncio.gather()`, which leaves uncompleted tasks running in the background when one fails, `TaskGroup` guarantees all spawned tasks are terminated when the `async with` block exits.',
        },
        keyTakeaways: ['Prefer TaskGroup over legacy asyncio.gather', 'Use Python 3.11+ except* syntax to catch ExceptionGroups cleanly'],
      },
      {
        id: 'step-3',
        title: 'Step 3: High-Throughput Worker Queues with Semaphores',
        durationMinutes: 6,
        content: 'When scraping websites or calling external LLM APIs, flooding targets with 5,000 parallel requests triggers HTTP 429 rate limits or socket exhaustion. Control concurrency using `asyncio.Semaphore` or `asyncio.Queue`.',
        code: {
          language: 'python',
          filename: 'bounded_queue.py',
          code: `import asyncio
import random

async def worker(worker_id: int, queue: asyncio.Queue, semaphore: asyncio.Semaphore):
    while True:
        url = await queue.get()
        try:
            async with semaphore: # Max 5 concurrent socket calls
                print(f"[Worker {worker_id}] Processing {url}...")
                await asyncio.sleep(random.uniform(0.1, 0.4))
        finally:
            queue.task_done()

async def main():
    queue = asyncio.Queue()
    semaphore = asyncio.Semaphore(5) # Concurrency ceiling

    # Enqueue 50 target items
    for i in range(50):
        await queue.put(f"https://api.internal/payload/{i}")

    # Spin up 3 worker coroutines
    workers = [
        asyncio.create_task(worker(w_id, queue, semaphore))
        for w_id in range(3)
    ]

    # Block until all queue items have been marked as done
    await queue.join()

    # Cancel daemon workers
    for w in workers:
        w.cancel()
    print("All 50 payloads successfully processed!")

asyncio.run(main())`,
        },
        callout: {
          type: 'tip',
          title: 'Queue vs Semaphore',
          content: 'A Semaphore limits peak active executions, while an asyncio.Queue provides backpressure and decoupling between producers and consumers.',
        },
        keyTakeaways: ['Use asyncio.Semaphore to honor API rate limits', 'Call queue.task_done() and await queue.join() to synchronize pipelines'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What happens if you execute time.sleep(5) inside an async Python coroutine?',
        options: [
          'Python automatically translates it into asyncio.sleep(5)',
          'The entire single-threaded event loop blocks, pausing all other concurrent tasks for 5 seconds',
          'A runtime exception is raised immediately',
          'It runs in a separate thread automatically',
        ],
        correctAnswer: 1,
        explanation: 'Python asyncio runs on a cooperative single thread. Calling synchronous blocking sleep blocks the entire thread, halting the scheduler.',
      },
    ],
  },
  {
    id: 'proxmox-ve8-homelab-zfs',
    slug: 'proxmox-ve8-homelab-hypervisor-zfs',
    title: 'Proxmox VE 8: Bare-Metal Homelab Hypervisor and ZFS Storage Pools',
    summary: 'Turn commodity PC hardware into an enterprise Type-1 hypervisor running lightweight LXC containers, KVM virtual machines, and ZFS mirror pools with automated snapshots.',
    category: 'virtualization',
    categoryLabel: 'Virtualization & Containers',
    difficulty: 'Advanced',
    readTimeMinutes: 16,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/topic_virtualization_cluster_1793303781964.jpg',
    tags: ['Proxmox', 'ZFS', 'KVM', 'LXC', 'Hypervisor', 'Homelab', 'SysAdmin'],
    prerequisites: ['Dedicated x86-64 machine with Intel VT-x or AMD-V virtualization enabled in BIOS', 'Two matching NVMe/SATA SSDs for ZFS mirror (recommended)'],
    overview: 'Proxmox Virtual Environment 8 is a Debian-based open-source Type-1 bare-metal hypervisor that combines Kernel-based Virtual Machines (KVM) with lightweight Linux Containers (LXC). By pairing it with enterprise ZFS storage, you gain copy-on-write snapshots, bit-rot detection, and high-density virtualization.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: BIOS Preparation and Boot Media Creation',
        durationMinutes: 4,
        content: 'Before installation, enter your BIOS/UEFI settings and enable hardware virtualization extensions (SVM Mode on AMD, Intel Virtualization Technology on Intel) and IOMMU.',
        code: {
          language: 'markdown',
          filename: 'bios_settings.md',
          code: `### Mandatory BIOS Configuration
- **AMD SVM Mode / Intel VT-x**: ENABLED (Required for KVM)
- **IOMMU (AMD-Vi / Intel VT-d)**: ENABLED (Required for PCIe device passthrough)
- **Above 4G Decoding / Re-Size BAR**: ENABLED (Required for modern GPU passthrough)
- **Secure Boot**: DISABLED (Recommended for custom Proxmox kernel modules)`,
        },
        callout: {
          type: 'warning',
          title: 'Static IP Requirement',
          content: 'Proxmox VE binds its web management portal and cluster configuration to a static IP address. Never deploy Proxmox on a dynamic DHCP lease.',
        },
        keyTakeaways: ['Enable SVM/VT-x and IOMMU in BIOS', 'Configure a reserved static IP on your local subnet'],
      },
      {
        id: 'step-2',
        title: 'Step 2: ZFS RAID-1 Mirror Pool Architecture',
        durationMinutes: 4,
        content: 'During the Proxmox installer target harddisk step, select `zfs (RAID1)` across two identical drives. This provides instant drive redundancy and bit-rot self-healing.',
        code: {
          language: 'bash',
          filename: 'zfs_status.sh',
          code: `# Inspect active ZFS storage pool health
zpool status

# Check compression ratio and allocated capacity
zfs list -o name,used,avail,refer,compressratio,mountpoint`,
        },
        callout: {
          type: 'arch',
          title: 'LZ4 Compression',
          content: 'ZFS enables LZ4 compression by default. Modern CPUs compress and decompress data in RAM faster than writing raw uncompressed bytes to NVMe drives, actually increasing read/write throughput!',
        },
        keyTakeaways: ['Select ZFS RAID1 for OS redundancy', 'Enjoy native copy-on-write snapshot capabilities'],
      },
      {
        id: 'step-3',
        title: 'Step 3: Lightweight LXC Containers vs KVM Virtual Machines',
        durationMinutes: 4,
        content: 'Understand when to deploy an LXC container versus a full KVM Virtual Machine. LXC containers share the host Linux kernel, booting in under 2 seconds with zero RAM overhead.',
        code: {
          language: 'text',
          filename: 'comparison.txt',
          code: `LXC Container:
- Shares host Linux kernel
- Starts in ~1.5 seconds
- Consumes ~40MB RAM at idle
- Best for: Docker host, Nginx, Pi-hole, Plex, databases

KVM Virtual Machine:
- Emulates hardware completely (BIOS, virtual NIC, virtual SCSI)
- Boots in ~15-30 seconds
- Dedicated RAM allocation
- Best for: Windows 11, FreeBSD, TrueNAS, isolated untrusted code`,
        },
        callout: {
          type: 'tip',
          title: 'Unprivileged LXC Containers',
          content: 'Always check "Unprivileged Container" when provisioning LXCs to prevent UID 0 (root) inside the container from mapping to root on the hypervisor host.',
        },
        keyTakeaways: ['Use LXC containers for 90% of Linux microservices', 'Reserve full VMs for Windows or kernel-modifying operating systems'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the primary architectural difference between an LXC container and a KVM virtual machine in Proxmox?',
        options: [
          'LXC emulates an ARM processor on x86 hardware',
          'LXC shares the underlying Proxmox Linux kernel, whereas KVM emulates a complete virtual machine with its own isolated kernel',
          'KVM cannot access network adapters',
          'LXC cannot write to ZFS pools',
        ],
        correctAnswer: 1,
        explanation: 'LXC containers share the host kernel via cgroups and namespaces, providing near-native bare-metal speed with minimal memory footprint.',
      },
    ],
  },
  {
    id: 'ai-production-rag-system',
    slug: 'building-production-rag-system',
    title: 'Building a Production RAG System: Vector Embeddings and Hybrid Search',
    summary: 'Design an end-to-end Retrieval-Augmented Generation pipeline combining dense vector embeddings, semantic chunking, and BM25 lexical re-ranking.',
    category: 'ai',
    categoryLabel: 'Artificial Intelligence',
    difficulty: 'Advanced',
    readTimeMinutes: 16,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/topic_local_ai_neural_1793303782368.jpg',
    tags: ['RAG', 'Vector DB', 'Embeddings', 'ChromaDB', 'Python', 'LLMs'],
    prerequisites: ['Python 3.10+ proficiency', 'Understanding of cosine similarity and tokenization'],
    overview: 'Standard LLMs hallucinate when asked about proprietary codebases or private documentation. Retrieval-Augmented Generation grounds the model by retrieving relevant passage snippets from a vector database before generating the final answer.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Document Chunking with Semantic Overlap',
        durationMinutes: 4,
        content: 'Arbitrary character splitting tears sentences across chunk boundaries. Use recursive semantic text splitting with 15-20% chunk overlap to preserve context.',
        code: {
          language: 'python',
          filename: 'chunking.py',
          code: `def recursive_chunk_text(text: str, chunk_size: int = 500, overlap: int = 80) -> list[str]:
    words = text.split()
    chunks = []
    i = 0
    while i < len(words):
        chunk = " ".join(words[i:i + chunk_size])
        chunks.append(chunk)
        i += chunk_size - overlap
    return chunks

sample_doc = "Modern Linux filesystems such as Btrfs and ZFS implement copy-on-write mechanics..."
chunks = recursive_chunk_text(sample_doc, chunk_size=50, overlap=10)
print(f"Generated {len(chunks)} contextual chunks.")`,
        },
        callout: {
          type: 'tip',
          title: 'Chunk Size Trade-Off',
          content: 'Small chunks (100-250 tokens) improve cosine similarity precision but risk losing broader contextual meaning. 500-800 tokens is typically optimal for technical tutorials.',
        },
        keyTakeaways: ['Always maintain chunk overlap to prevent boundary information loss', 'Store metadata (source, section title, page) alongside chunk text'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Vector Embedding Generation and Storage in ChromaDB',
        durationMinutes: 5,
        content: 'Dense embeddings transform text passages into high-dimensional vectors (e.g., 768 or 1536 floats) where semantically similar concepts cluster together in vector space.',
        code: {
          language: 'python',
          filename: 'vector_store.py',
          code: `import chromadb
from chromadb.utils import embedding_functions

# Initialize persistent embedded Chroma vector database
client = chromadb.PersistentClient(path="./chroma_db")

# Use fast local all-MiniLM-L6-v2 embeddings (runs on CPU/GPU)
emb_fn = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

collection = client.get_or_create_collection(
    name="tech_tutorials_docs",
    embedding_function=emb_fn
)

# Insert documents with unique IDs and metadata
collection.add(
    documents=[
        "ZFS RAID-Z1 requires a minimum of 3 disks and tolerates a single drive failure.",
        "Docker bridge networks provide DNS resolution between containers via container names."
    ],
    metadatas=[{"topic": "zfs"}, {"topic": "docker"}],
    ids=["doc-1", "doc-2"]
)`,
        },
        callout: {
          type: 'arch',
          title: 'HNSW Indexing',
          content: 'ChromaDB uses Hierarchical Navigable Small World (HNSW) graph indexing, allowing nearest-neighbor vector lookups in logarithmic O(log N) time.',
        },
        keyTakeaways: ['Use local SentenceTransformers to avoid embedding API charges', 'ChromaDB persists collections locally on disk'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why is chunk overlap critical when splitting technical documentation for vector search?',
        options: [
          'It doubles the speed of embedding generation',
          'It prevents crucial contextual meaning or code definitions from being severed at chunk boundaries',
          'It reduces the size of the vector database on disk',
          'It forces the model to ignore duplicate tokens',
        ],
        correctAnswer: 1,
        explanation: 'Without overlap, a question about a sentence split across two chunks will have poor similarity scores in both chunks.',
      },
    ],
  },
  {
    id: 'windows-11-power-user-tweaks',
    slug: 'windows-11-power-user-registry-tweaks',
    title: 'Windows 11 Power User Guide: Registry Optimization, Winget, and Safe Debloating',
    summary: 'Streamline Windows 11 for software development: restore classic responsive context menus, disable intrusive telemetry, and automate workstation setup via Winget scripts.',
    category: 'windows',
    categoryLabel: 'Windows 11',
    difficulty: 'Beginner',
    readTimeMinutes: 9,
    updatedDate: 'October 2026',
    heroImage: '/src/assets/images/hero_computing_lab_1793303781977.jpg',
    tags: ['Windows 11', 'Winget', 'PowerToys', 'Registry', 'SysAdmin', 'Optimization'],
    prerequisites: ['Windows 11 Home or Pro', 'Administrator access to PowerShell'],
    overview: 'Windows 11 introduces visual polish but also adds advertising widgets, delayed two-step context menus, and telemetry overhead. This guide shows how to cleanly automate a fresh developer workstation setup using Windows Package Manager (winget) and non-destructive registry tweaks.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Automated Workstation Bootstrap with Winget',
        durationMinutes: 3,
        content: 'Never download installer .exes manually through a web browser. Windows Package Manager installs, updates, and verifies hash signatures automatically.',
        terminalCommand: 'winget install Microsoft.PowerToys Git.Git Docker.DockerDesktop',
        code: {
          language: 'powershell',
          filename: 'bootstrap.ps1',
          code: `# Install essential developer toolchain in one silent command
$packages = @(
    "Git.Git",
    "Microsoft.VisualStudioCode",
    "Microsoft.PowerToys",
    "Microsoft.WindowsTerminal",
    "Docker.DockerDesktop",
    "Python.Python.3.12",
    "JanDeDobbeleer.OhMyPosh"
)

foreach ($pkg in $packages) {
    winget install --id $pkg --exact --silent --accept-package-agreements --accept-source-agreements
}`,
        },
        callout: {
          type: 'tip',
          title: 'Upgrade Everything at Once',
          content: 'Run `winget upgrade --all` weekly to update every installed third-party app and runtime simultaneously.',
        },
        keyTakeaways: ['Automate workstation setups with winget scripts', 'Silent flags enable hands-free installations'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Restoring the Instant Classic Right-Click Context Menu',
        durationMinutes: 3,
        content: 'Eliminate the frustrating "Show more options" delay by directing Windows File Explorer to display the full Win32 context menu on first click.',
        code: {
          language: 'powershell',
          filename: 'restore_context_menu.ps1',
          code: `# Add override CLSID to CurrentUser registry
reg add "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32" /f /ve

# Restart explorer.exe to apply changes immediately
Stop-Process -Name explorer -Force`,
        },
        callout: {
          type: 'note',
          title: 'Fully Reversible',
          content: 'To revert to default Windows 11 context menus, simply run: `reg delete "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}" /f` and restart explorer.',
        },
        keyTakeaways: ['Registry keys in HKCU do not require rebooting the machine', 'Restart explorer.exe to see instant effect'],
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which built-in Windows CLI package manager allows single-command silent software provisioning?',
        options: ['Chocolatey', 'Scoop', 'Winget (Windows Package Manager)', 'Apt-Windows'],
        correctAnswer: 2,
        explanation: 'Winget is Microsoft\'s native, officially maintained package manager included out-of-the-box in Windows 10 and 11.',
      },
    ],
  },
];
