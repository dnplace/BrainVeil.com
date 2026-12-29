export interface TerminalOutputLine {
  id: string;
  type: 'command' | 'output' | 'error' | 'success' | 'table';
  text: string;
}

export function executeCommand(cmd: string): TerminalOutputLine[] {
  const trimmed = cmd.trim();
  const lower = trimmed.toLowerCase();
  const parts = trimmed.split(' ').filter(Boolean);
  const command = parts[0]?.toLowerCase() || '';
  const args = parts.slice(1);

  if (!trimmed) {
    return [];
  }

  const results: TerminalOutputLine[] = [
    { id: Math.random().toString(), type: 'command', text: `$ ${trimmed}` },
  ];

  const pushOutput = (text: string, type: 'output' | 'error' | 'success' | 'table' = 'output') => {
    results.push({ id: Math.random().toString(), type, text });
  };

  switch (command) {
    case 'help':
      pushOutput('TechTutorials Interactive Shell v3.4 [Linux x86_64]');
      pushOutput('Available system & diagnostic commands:');
      pushOutput('  uname -a          : Display system kernel architecture and host specs');
      pushOutput('  nvidia-smi        : Inspect GPU temperature, VRAM allocation, and CUDA compute');
      pushOutput('  docker ps         : List active Docker containers and port mappings');
      pushOutput('  ollama list       : List local LLM quantized models installed in storage');
      pushOutput('  ollama run <mod>  : Query local AI model directly through CLI');
      pushOutput('  systemctl status  : Check status of systemd service (e.g. systemctl status ollama)');
      pushOutput('  free -h           : Inspect host RAM and swap space utilization');
      pushOutput('  df -h             : Display physical NVMe / SSD disk usage');
      pushOutput('  ls -la            : List directory contents with file permissions');
      pushOutput('  cat <file>        : Print contents of a file (e.g. cat Modelfile)');
      pushOutput('  ip a              : Display network interfaces and IP addresses');
      pushOutput('  whoami / pwd      : Current user session and working directory');
      pushOutput('  clear             : Clear the terminal console buffer');
      break;

    case 'clear':
      return [];

    case 'whoami':
      pushOutput('sysadmin');
      break;

    case 'pwd':
      pushOutput('/home/sysadmin/workspace');
      break;

    case 'uname':
      if (args.includes('-a') || args.length === 0) {
        pushOutput('Linux techtutorials-node 6.8.0-45-generic #45-Ubuntu SMP PREEMPT_DYNAMIC Thu Oct 2026 x86_64 GNU/Linux');
      } else {
        pushOutput('Linux');
      }
      break;

    case 'nvidia-smi':
      pushOutput('+-----------------------------------------------------------------------------------------+', 'table');
      pushOutput('| NVIDIA-SMI 555.58.02              Driver Version: 555.58.02      CUDA Version: 12.5     |', 'table');
      pushOutput('|-----------------------------------------+------------------------+----------------------|', 'table');
      pushOutput('| GPU  Name                 Persistence-M | Bus-Id          Disp.A | Volatile Uncorr. ECC |', 'table');
      pushOutput('| Fan  Temp   Perf          Pwr:Usage/Cap |           Memory-Usage | GPU-Util  Compute M. |', 'table');
      pushOutput('|=========================================+========================+======================|', 'table');
      pushOutput('|   0  NVIDIA GeForce RTX 4090        Off | 00000000:01:00.0   Off |                  N/A |', 'table');
      pushOutput('| 38%   42C    P2              46W / 450W |   6240MiB / 24564MiB   |     14%      Default |', 'table');
      pushOutput('+-----------------------------------------+------------------------+----------------------+', 'table');
      pushOutput('| Processes:                                                                              |', 'table');
      pushOutput('|  GPU   GI   CI        PID   Type   Process name                              GPU Memory |', 'table');
      pushOutput('|        ID   ID                                                               Usage      |', 'table');
      pushOutput('|=========================================================================================|', 'table');
      pushOutput('|    0   N/A  N/A      4921      C   ollama_llama_server                          5120MiB |', 'table');
      pushOutput('|    0   N/A  N/A      6104      C   python3 (pytorch_worker)                     1080MiB |', 'table');
      pushOutput('+-----------------------------------------------------------------------------------------+', 'table');
      break;

    case 'docker':
      if (args[0] === 'ps' || (args[0] === 'compose' && args[1] === 'ps')) {
        pushOutput('CONTAINER ID   IMAGE                               COMMAND                  CREATED         STATUS                   PORTS                                           NAMES', 'table');
        pushOutput('d8e41a9bf210   ghcr.io/open-webui/open-webui:main  "bash start.sh"          2 hours ago     Up 2 hours (healthy)     0.0.0.0:3000->8080/tcp                          open-webui', 'table');
        pushOutput('71cf82ab4102   caddy:2.8-alpine                    "caddy run --config…"   3 hours ago     Up 3 hours (healthy)     0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp, udp   caddy-proxy', 'table');
        pushOutput('3a912bb09822   vaultwarden/server:latest           "/start.sh"              5 days ago      Up 5 days (healthy)      80/tcp                                          vaultwarden', 'table');
      } else if (args[0] === 'compose' && args[1] === 'up') {
        pushOutput('[+] Running 2/2', 'success');
        pushOutput(' ✔ Network proxy-network       Created', 'success');
        pushOutput(' ✔ Container caddy-proxy       Started', 'success');
      } else {
        pushOutput(`Docker version 27.3.1, build 4122c30. Run 'docker ps' or 'docker compose up' to test.`);
      }
      break;

    case 'ollama':
      if (args[0] === 'list') {
        pushOutput('NAME               ID              SIZE      MODIFIED', 'table');
        pushOutput('llama3.1:8b        39e7270c109f    4.7 GB    2 hours ago', 'table');
        pushOutput('mistral:7b         61e88e884507    4.1 GB    1 day ago', 'table');
        pushOutput('nomic-embed-text   0a10c06a1006    274 MB    3 days ago', 'table');
      } else if (args[0] === 'run') {
        const model = args[1] || 'llama3.1:8b';
        pushOutput(`Pulling manifest & running ${model}...`, 'output');
        pushOutput(`[Llama 3.1 8B Response]: "System initial check passed. GPU tensor compute stream active at 68.4 tokens/sec on RTX 4090."`, 'success');
      } else {
        pushOutput(`Ollama v0.3.14. Try 'ollama list' or 'ollama run llama3.1:8b'.`);
      }
      break;

    case 'systemctl':
      if (args[0] === 'status') {
        const svc = args[1] || 'ollama.service';
        pushOutput(`● ${svc} - Ollama LLM Inference Daemon`);
        pushOutput(`     Loaded: loaded (/etc/systemd/system/ollama.service; enabled; preset: enabled)`);
        pushOutput(`     Active: active (running) since Thu 2026-10-29 10:14:22 UTC; 2h 41min ago`, 'success');
        pushOutput(`   Main PID: 4921 (ollama)`);
        pushOutput(`      Tasks: 28 (limit: 38240)`);
        pushOutput(`     Memory: 5.1G (peak: 6.2G)`);
        pushOutput(`        CPU: 1min 12.451s`);
        pushOutput(`     CGroup: /system.slice/ollama.service`);
        pushOutput(`             └─4921 /usr/local/bin/ollama serve`);
      } else {
        pushOutput('systemd 255.4-1ubuntu8 (x86_64). Try: systemctl status ollama');
      }
      break;

    case 'free':
      pushOutput('               total        used        free      shared  buff/cache   available', 'table');
      pushOutput('Mem:            31Gi       7.8Gi        18Gi       412Mi       5.2Gi        22Gi', 'table');
      pushOutput('Swap:          8.0Gi          0B       8.0Gi', 'table');
      break;

    case 'df':
      pushOutput('Filesystem      Size  Used Avail Use% Mounted on', 'table');
      pushOutput('/dev/nvme0n1p2  1.8T  342G  1.4T  20% /', 'table');
      pushOutput('tmpfs           3.2G  2.1M  3.2G   1% /run', 'table');
      pushOutput('/dev/nvme0n1p1  1.0G  118M  882M  12% /boot/efi', 'table');
      break;

    case 'ls':
      pushOutput('drwxr-xr-x  6 sysadmin sysadmin  4096 Oct 29 12:00 .');
      pushOutput('drwxr-xr-x 24 sysadmin sysadmin  4096 Oct 29 10:00 ..');
      pushOutput('-rw-r--r--  1 sysadmin sysadmin   742 Oct 29 11:20 docker-compose.yml');
      pushOutput('-rw-r--r--  1 sysadmin sysadmin   320 Oct 29 11:35 Modelfile');
      pushOutput('-rwxr-xr-x  1 sysadmin sysadmin  1420 Oct 29 11:45 server_hardening.sh');
      pushOutput('drwxr-xr-x  3 sysadmin sysadmin  4096 Oct 29 11:10 homelab_storage');
      break;

    case 'cat':
      if (args[0] === 'Modelfile') {
        pushOutput('FROM llama3.1:8b\nPARAMETER temperature 0.2\nPARAMETER num_ctx 8192\nSYSTEM "You are an expert Linux Systems Engineer. Keep replies concise and grounded."');
      } else if (args[0] === 'docker-compose.yml') {
        pushOutput('services:\n  caddy:\n    image: caddy:2.8-alpine\n    ports:\n      - "80:80"\n      - "443:443"\n    networks:\n      - proxy-network');
      } else {
        pushOutput(`cat: ${args[0] || 'file'}: No such file. Try: cat Modelfile or cat docker-compose.yml`, 'error');
      }
      break;

    case 'ip':
      if (args[0] === 'a' || args[0] === 'addr') {
        pushOutput('1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN');
        pushOutput('    inet 127.0.0.1/8 scope host lo');
        pushOutput('2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP');
        pushOutput('    inet 192.168.1.140/24 brd 192.168.1.255 scope global dynamic eth0');
        pushOutput('3: docker0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP');
        pushOutput('    inet 172.17.0.1/16 brd 172.17.255.255 scope global docker0');
      } else {
        pushOutput('Try: ip a');
      }
      break;

    default:
      if (lower.startsWith('curl')) {
        pushOutput('HTTP/2 200 OK');
        pushOutput('server: Caddy');
        pushOutput('content-type: application/json; charset=utf-8');
        pushOutput('date: Thu, 29 Oct 2026 19:55:00 GMT');
        pushOutput('{"status": "healthy", "service": "TechTutorials API", "uptime": "99.98%"}', 'success');
      } else if (lower.startsWith('sudo')) {
        pushOutput('[sudo] password for sysadmin: ********');
        pushOutput(`Command executed with elevated privileges.`);
      } else {
        pushOutput(`bash: ${command}: command not recognized. Type 'help' to view available interactive tools.`, 'error');
      }
      break;
  }

  return results;
}
