export type LogLevel = 'INFO' | 'SUCCESS' | 'WARNING' | 'CRITICAL'
export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface LogEntry {
  id: string
  timestamp: string
  level: LogLevel
  message: string
}

export interface Alert {
  id: string
  timestamp: string
  severity: Severity
  title: string
  description: string
  source: 'Prompt' | 'Sandbox' | 'Syscall' | 'MCP'
}

export interface SandboxContainer {
  id: string
  status: 'RUNNING' | 'STOPPED' | 'BLOCKED' | 'TERMINATED'
  cpuUsagePct: number
  memoryUsageMb: number
  networkPolicy: 'DENY_ALL' | 'ALLOW_MCP_ONLY' | 'ALLOW_ALL'
}

export type PipelineState = 'pending' | 'running' | 'success' | 'blocked'

export interface PipelineStep {
  key:
    | 'prompt'
    | 'risk'
    | 'sandbox'
    | 'syscall'
    | 'mcp'
    | 'result'
  label: string
  state: PipelineState
}

export interface PolicyToggles {
  allowNetworkAccess: boolean
  allowShellExecution: boolean
  allowSystemFileAccess: boolean
  enablePromptInjectionDetection: boolean
}

