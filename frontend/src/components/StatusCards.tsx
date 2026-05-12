import { AlertTriangle, Box, Gauge, Shield } from 'lucide-react'
import type { Severity } from '../types'
import { Badge } from './ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

function sevBadgeVariant(sev: Severity): 'success' | 'warning' | 'critical' | 'neutral' {
  if (sev === 'LOW') return 'success'
  if (sev === 'MEDIUM') return 'warning'
  if (sev === 'HIGH' || sev === 'CRITICAL') return 'critical'
  return 'neutral'
}

function sevLabel(sev: Severity) {
  return sev === 'LOW' ? 'LOW' : sev === 'MEDIUM' ? 'MEDIUM' : sev === 'HIGH' ? 'HIGH' : 'CRITICAL'
}

export function StatusCards({
  currentRisk,
  sandboxStatus,
  activeAlerts,
  requestsProcessed,
}: {
  currentRisk: Severity
  sandboxStatus: 'READY' | 'RUNNING' | 'BLOCKED' | 'IDLE'
  activeAlerts: number
  requestsProcessed: number
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-cyan-200" />
            Current Risk Level
          </CardTitle>
          <Badge variant={sevBadgeVariant(currentRisk)}>{sevLabel(currentRisk)}</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-semibold tracking-tight text-slate-100">
            {sevLabel(currentRisk)}
          </div>
          <p className="mt-1 text-xs text-slate-400">Composite score from prompt + runtime telemetry.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Box className="h-4 w-4 text-emerald-200" />
            Sandbox Status
          </CardTitle>
          <Badge
            variant={
              sandboxStatus === 'RUNNING'
                ? 'info'
                : sandboxStatus === 'READY'
                  ? 'success'
                  : sandboxStatus === 'BLOCKED'
                    ? 'critical'
                    : 'neutral'
            }
          >
            {sandboxStatus}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-semibold tracking-tight text-slate-100">
            {sandboxStatus === 'RUNNING' ? 'Isolated execution' : sandboxStatus === 'READY' ? 'Hardened' : sandboxStatus}
          </div>
          <p className="mt-1 text-xs text-slate-400">Seccomp + filesystem policy enforcement.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-200" />
            Active Alerts
          </CardTitle>
          <Badge variant={activeAlerts > 0 ? 'warning' : 'success'}>
            {activeAlerts > 0 ? 'ATTENTION' : 'CLEAR'}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-semibold tracking-tight text-slate-100">{activeAlerts}</div>
          <p className="mt-1 text-xs text-slate-400">Recent high-signal detections awaiting review.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-emerald-200" />
            Requests Processed
          </CardTitle>
          <Badge variant="neutral">24h</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-semibold tracking-tight text-slate-100">{requestsProcessed}</div>
          <p className="mt-1 text-xs text-slate-400">Monitored executions mediated by Secure MCP.</p>
        </CardContent>
      </Card>
    </div>
  )
}

