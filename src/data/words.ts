// Word dataset organized by category and difficulty
// Short (3-5 chars), Medium (6-8 chars), Long (9+ chars)

export interface WordCategory {
    name: string;
    short: string[];
    medium: string[];
    long: string[];
}

export const wordCategories: WordCategory[] = [
    {
        name: 'cybersecurity',
        short: ['hack', 'worm', 'spam', 'ddos', 'ssl', 'xss', 'dos', 'apt', 'ids'],
        medium: ['exploit', 'trojan', 'botnet', 'cipher', 'phish', 'breach', 'spoof', 'brute'],
        long: ['firewall', 'malware', 'ransomware', 'rootkit', 'backdoor', 'keylogger', 'zeroday', 'honeypot', 'sandbox'],
    },
    {
        name: 'linux',
        short: ['sudo', 'grep', 'bash', 'chmod', 'curl', 'kill', 'ping', 'ssh', 'tar', 'sed', 'awk', 'cat'],
        medium: ['kernel', 'daemon', 'crontab', 'rsync', 'socket', 'chroot', 'sysctl'],
        long: ['iptables', 'systemctl', 'journalctl', 'container', 'namespace', 'traceroute', 'netfilter'],
    },
    {
        name: 'networking',
        short: ['tcp', 'udp', 'dns', 'vpn', 'nat', 'lan', 'wan', 'arp', 'mac', 'ip'],
        medium: ['packet', 'router', 'subnet', 'proxy', 'tunnel', 'switch', 'bridge'],
        long: ['protocol', 'bandwidth', 'handshake', 'multicast', 'broadcast', 'websocket', 'localhost'],
    },
    {
        name: 'programming',
        short: ['code', 'loop', 'func', 'heap', 'args', 'byte', 'hash', 'node', 'enum', 'void'],
        medium: ['buffer', 'thread', 'deploy', 'docker', 'inject', 'module', 'binary', 'parser'],
        long: ['overflow', 'compiler', 'debugger', 'algorithm', 'recursion', 'serialize', 'interface', 'exception'],
    },
];

export type Difficulty = 'slow' | 'medium' | 'fast' | 'insane';

export function getRandomWord(difficulty: Difficulty): string {
    // Pick a random category
    const category = wordCategories[Math.floor(Math.random() * wordCategories.length)];

    let pool: string[];
    switch (difficulty) {
        case 'slow':
            pool = [...category.short];
            break;
        case 'medium':
            pool = [...category.short, ...category.medium];
            break;
        case 'fast':
            pool = [...category.medium, ...category.long];
            break;
        case 'insane':
            pool = [...category.medium, ...category.long];
            break;
        default:
            pool = [...category.short, ...category.medium];
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

export function getAllWords(): string[] {
    return wordCategories.flatMap((cat) => [...cat.short, ...cat.medium, ...cat.long]);
}
