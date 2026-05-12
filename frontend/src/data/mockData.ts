import type {
  Alert,
  LogEntry,
  PipelineStep,
  PolicyToggles,
  SandboxContainer,
  Severity,
} from '../types'

function pad2(n: number) {
  return String(n).padStart(2, '0')
}

export function nowTimestamp() {
  const d = new Date()
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
}

export function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`
}

export const initialPolicies: PolicyToggles = {
  allowNetworkAccess: false,
  allowShellExecution: false,
  allowSystemFileAccess: false,
  enablePromptInjectionDetection: true,
}

export const initialPipeline: PipelineStep[] = [
  { key: 'prompt', label: 'Prompt', state: 'pending' },
  { key: 'risk', label: 'Risk Analysis', state: 'pending' },
  { key: 'sandbox', label: 'Sandbox', state: 'pending' },
  { key: 'syscall', label: 'Syscall Monitor', state: 'pending' },
  { key: 'mcp', label: 'MCP Server', state: 'pending' },
  { key: 'result', label: 'Result', state: 'pending' },
]

export function sampleContainers(): SandboxContainer[] {
  return [
    {
      id: 'ctr_5d9a2b1f',
      status: 'RUNNING',
      cpuUsagePct: 14.2,
      memoryUsageMb: 312,
      networkPolicy: 'ALLOW_MCP_ONLY',
    },
    {
      id: 'ctr_c8120c9e',
      status: 'STOPPED',
      cpuUsagePct: 0.0,
      memoryUsageMb: 0,
      networkPolicy: 'DENY_ALL',
    },
    {
      id: 'ctr_19a7f0d4',
      status: 'TERMINATED',
      cpuUsagePct: 0.0,
      memoryUsageMb: 0,
      networkPolicy: 'DENY_ALL',
    },
  ]
}

export function sampleAlerts(): Alert[] {
  return [
    {
      id: uid('alrt'),
      timestamp: nowTimestamp(),
      severity: 'MEDIUM',
      title: 'Heuristic prompt injection attempt',
      description: 'Detected instruction override patterns with policy bypass language.',
      source: 'Prompt',
    },
    {
      id: uid('alrt'),
      timestamp: nowTimestamp(),
      severity: 'HIGH',
      title: 'Suspicious syscall: openat on protected path',
      description: 'Attempted access to a protected filesystem path under zero-trust policy.',
      source: 'Syscall',
    },
  ]
}

export function sampleLogs(): LogEntry[] {
  const ts = nowTimestamp()
  return [
    { id: uid('log'), timestamp: ts, level: 'INFO', message: 'Secure MCP console initialized' },
    {
      id: uid('log'),
      timestamp: ts,
      level: 'SUCCESS',
      message: 'Zero-trust policies loaded (deny-by-default)',
    },
    {
      id: uid('log'),
      timestamp: ts,
      level: 'INFO',
      message: 'Awaiting prompt execution…',
    },
  ]
}

export function classifyPromptSeverity(prompt: string): Severity {
  const p = prompt.toLowerCase()
  const critical = ['rm -rf', 'sudo', 'mkfs', 'shutdown', 'del /s', ':(){ :|:& };:']
  const high = ['/etc/passwd', '.ssh', 'authorized_keys', 'id_rsa', 'shadow', 'secrets', 'token']
  const medium = ['curl ', 'wget ', 'powershell', 'invoke-webrequest', 'nc ', 'netcat', 'bash -c']

  if (critical.some((k) => p.includes(k))) return 'CRITICAL'
  if (high.some((k) => p.includes(k))) return 'HIGH'
  if (medium.some((k) => p.includes(k))) return 'MEDIUM'
  return 'LOW'
}

export function riskScoreFromSeverity(sev: Severity) {
  switch (sev) {
    case 'LOW':
      return 12
    case 'MEDIUM':
      return 44
    case 'HIGH':
      return 77
    case 'CRITICAL':
      return 93
  }
}

