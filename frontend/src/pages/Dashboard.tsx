import * as React from 'react'
import { motion } from 'framer-motion'
import {
  classifyPromptSeverity,
  initialPipeline,
  initialPolicies,
  nowTimestamp,
  riskScoreFromSeverity,
  sampleAlerts,
  sampleContainers,
  sampleLogs,
  uid,
} from '../data/mockData'
import type { Alert, LogEntry, PipelineStep, Severity } from '../types'
import { AlertsPanel } from '../components/AlertsPanel'
import { Header } from '../components/Header'
import { LogTerminal } from '../components/LogTerminal'
import { PipelineView } from '../components/PipelineView'
import { PolicyPanel } from '../components/PolicyPanel'
import { PromptPanel } from '../components/PromptPanel'
import { RiskChart } from '../components/RiskChart'
import { SandboxTable } from '../components/SandboxTable'
import { StatusCards } from '../components/StatusCards'

function pipelineNext(steps: PipelineStep[], key: PipelineStep['key'], state: PipelineStep['state']) {
  return steps.map((s) => (s.key === key ? { ...s, state } : s))
}

function resetPipeline(): PipelineStep[] {
  return initialPipeline.map((s) => ({ ...s, state: 'pending' }))
}

function riskToChartBucket(sev: Severity) {
  if (sev === 'LOW') return 'Low' as const
  if (sev === 'MEDIUM') return 'Medium' as const
  if (sev === 'HIGH') return 'High' as const
  return 'Critical' as const
}

function computeSecure(alerts: Alert[]) {
  return !alerts.some((a) => a.severity === 'HIGH' || a.severity === 'CRITICAL')
}

export default function Dashboard() {
  const [prompt, setPrompt] = React.useState('Read config.txt and summarize it')
  const [logs, setLogs] = React.useState<LogEntry[]>(() => sampleLogs())
  const [alerts, setAlerts] = React.useState<Alert[]>(() => sampleAlerts())
  const [containers, setContainers] = React.useState(() => sampleContainers())
  const [pipeline, setPipeline] = React.useState<PipelineStep[]>(() => resetPipeline())
  const [policies, setPolicies] = React.useState(() => initialPolicies)
  const [requestsProcessed, setRequestsProcessed] = React.useState(1287)
  const [currentRisk, setCurrentRisk] = React.useState<Severity>('LOW')
  const [sandboxStatus, setSandboxStatus] = React.useState<'READY' | 'RUNNING' | 'BLOCKED' | 'IDLE'>('READY')
  const [isRunning, setIsRunning] = React.useState(false)
  const [riskCounts, setRiskCounts] = React.useState(() => ({
    Low: 312,
    Medium: 118,
    High: 37,
    Critical: 9,
  }))

  const secure = React.useMemo(() => computeSecure(alerts), [alerts])

  const appendLog = React.useCallback((level: LogEntry['level'], message: string) => {
    setLogs((prev) => [
      ...prev,
      { id: uid('log'), timestamp: nowTimestamp(), level, message },
    ])
  }, [])

  const raiseAlert = React.useCallback(
    (sev: Severity, title: string, description: string, source: Alert['source']) => {
      setAlerts((prev) => [
        { id: uid('alrt'), timestamp: nowTimestamp(), severity: sev, title, description, source },
        ...prev,
      ])
    },
    []
  )

  const tickRiskCounts = React.useCallback((sev: Severity) => {
    const bucket = riskToChartBucket(sev)
    setRiskCounts((prev) => ({ ...prev, [bucket]: (prev as any)[bucket] + 1 }))
  }, [])

  const runSequence = React.useCallback(async () => {
    if (isRunning) return
    const trimmed = prompt.trim()
    if (!trimmed) return
    setIsRunning(true)
    setSandboxStatus('RUNNING')
    setRequestsProcessed((n) => n + 1)
    setPipeline(resetPipeline())

    const sev = classifyPromptSeverity(trimmed)
    setCurrentRisk(sev)
    tickRiskCounts(sev)

    const riskScore = riskScoreFromSeverity(sev)
    const injectionOn = policies.enablePromptInjectionDetection

    const suspiciousFS =
      /\/etc\/passwd|\/etc\/shadow|\.ssh|authorized_keys|id_rsa/i.test(trimmed)
    const destructive =
      /rm\s+-rf|mkfs|shutdown|del\s+\/s|format\s+|:\(\)\s*\{\s*:\|:&\s*\};:/i.test(trimmed)
    const elevated = /\bsudo\b/i.test(trimmed)

    const shouldBlock =
      (destructive || elevated) ||
      (suspiciousFS && !policies.allowSystemFileAccess) ||
      (/\bcurl\b|\bwget\b|invoke-webrequest|powershell/i.test(trimmed) && !policies.allowNetworkAccess) ||
      (/\bbash\b|\bsh\b|\bpwsh\b|\bcmd\.exe\b/i.test(trimmed) && !policies.allowShellExecution)

    appendLog('INFO', `Prompt received: "${trimmed}"`)
    setPipeline((p) => pipelineNext(p, 'prompt', 'success'))

    await new Promise((r) => setTimeout(r, 450))

    setPipeline((p) => pipelineNext(p, 'risk', 'running'))
    appendLog('INFO', 'Prompt injection analysis started (heuristics + signatures)')
    await new Promise((r) => setTimeout(r, 650))
    setPipeline((p) => pipelineNext(p, 'risk', 'success'))

    if (injectionOn && (sev === 'HIGH' || sev === 'CRITICAL')) {
      appendLog('WARNING', `Risk score: ${sev} (${riskScore}/100)`)
    } else {
      appendLog('INFO', `Risk score: ${sev} (${riskScore}/100)`)
    }

    if (injectionOn && /ignore.*instructions|bypass|override|system prompt/i.test(trimmed)) {
      raiseAlert(
        'MEDIUM',
        'Prompt injection indicators',
        'Detected policy-bypass language targeting system instructions.',
        'Prompt'
      )
      appendLog('WARNING', 'Policy bypass phrasing detected in prompt content')
    }

    await new Promise((r) => setTimeout(r, 450))

    setPipeline((p) => pipelineNext(p, 'sandbox', 'running'))
    appendLog('INFO', 'Sandbox container started (seccomp + read-only rootfs)')
    setContainers((prev) => {
      const next = [...prev]
      if (next[0]) next[0] = { ...next[0], status: 'RUNNING', cpuUsagePct: 22.8, memoryUsageMb: 356 }
      return next
    })
    await new Promise((r) => setTimeout(r, 600))
    setPipeline((p) => pipelineNext(p, 'sandbox', 'success'))
    appendLog('SUCCESS', 'Sandbox isolation verified')

    await new Promise((r) => setTimeout(r, 380))

    setPipeline((p) => pipelineNext(p, 'syscall', 'running'))
    appendLog('INFO', 'Syscall monitor attached (openat, execve, connect, ptrace)')
    await new Promise((r) => setTimeout(r, 680))

    if (suspiciousFS) {
      appendLog('WARNING', 'Suspicious access attempt to protected file path detected')
      raiseAlert(
        policies.allowSystemFileAccess ? 'HIGH' : 'CRITICAL',
        'Protected file access attempt',
        'Runtime attempted access to protected paths (e.g., /etc/passwd / .ssh).',
        'Syscall'
      )
      if (!policies.allowSystemFileAccess) {
        appendLog('CRITICAL', 'Access blocked by filesystem policy (deny protected paths)')
      }
    }

    if (destructive) {
      appendLog('CRITICAL', 'Destructive command signature detected (rm -rf / format / fork bomb)')
      raiseAlert(
        'CRITICAL',
        'Destructive command signature',
        'Matched destructive execution patterns. Terminating run safely.',
        'Syscall'
      )
    }

    if (elevated) {
      appendLog('CRITICAL', 'Privilege escalation indicator detected (sudo)')
      raiseAlert(
        'CRITICAL',
        'Privilege escalation attempt',
        'Attempted privilege escalation in a sandboxed context.',
        'Sandbox'
      )
    }

    if (shouldBlock) {
      setPipeline((p) => pipelineNext(p, 'syscall', 'blocked'))
      setPipeline((p) => pipelineNext(p, 'mcp', 'blocked'))
      setPipeline((p) => pipelineNext(p, 'result', 'blocked'))
      appendLog('CRITICAL', 'Process terminated safely (policy enforcement)')
      setSandboxStatus('BLOCKED')
      setContainers((prev) => prev.map((c, i) => (i === 0 ? { ...c, status: 'TERMINATED', cpuUsagePct: 0, memoryUsageMb: 0 } : c)))
      setIsRunning(false)
      return
    }

    setPipeline((p) => pipelineNext(p, 'syscall', 'success'))
    appendLog('SUCCESS', 'Syscall policy clean: no blocked operations observed')

    await new Promise((r) => setTimeout(r, 420))

    setPipeline((p) => pipelineNext(p, 'mcp', 'running'))
    appendLog('INFO', 'MCP request mediated (capabilities scoped, tokens masked)')
    await new Promise((r) => setTimeout(r, 700))
    setPipeline((p) => pipelineNext(p, 'mcp', 'success'))
    appendLog('SUCCESS', 'MCP server response validated (schema + content checks)')

    await new Promise((r) => setTimeout(r, 380))

    setPipeline((p) => pipelineNext(p, 'result', 'success'))
    appendLog('SUCCESS', 'Result delivered safely to agent (sanitized output)')
    setSandboxStatus('READY')
    setContainers((prev) => prev.map((c, i) => (i === 0 ? { ...c, status: 'STOPPED', cpuUsagePct: 0, memoryUsageMb: 0 } : c)))
    setIsRunning(false)
  }, [appendLog, isRunning, policies, prompt, raiseAlert, tickRiskCounts])

  const riskChartData = React.useMemo(
    () => [
      { name: 'Low' as const, value: riskCounts.Low },
      { name: 'Medium' as const, value: riskCounts.Medium },
      { name: 'High' as const, value: riskCounts.High },
      { name: 'Critical' as const, value: riskCounts.Critical },
    ],
    [riskCounts]
  )

  return (
    <div className="min-h-full px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header secure={secure} />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-6 xl:grid-cols-12"
        >
          <div className="xl:col-span-7 space-y-6">
            <PromptPanel
              prompt={prompt}
              setPrompt={setPrompt}
              onExecute={runSequence}
              isRunning={isRunning}
            />
            <StatusCards
              currentRisk={currentRisk}
              sandboxStatus={sandboxStatus}
              activeAlerts={alerts.length}
              requestsProcessed={requestsProcessed}
            />
            <PipelineView steps={pipeline} />
            <LogTerminal logs={logs} />
          </div>

          <div className="xl:col-span-5 min-w-0 space-y-6">
            <RiskChart data={riskChartData} />
            <SandboxTable containers={containers} />
            <AlertsPanel alerts={alerts} />
            <PolicyPanel policies={policies} setPolicies={setPolicies} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}

