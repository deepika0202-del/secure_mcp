import * as React from 'react'
import { Network, TerminalSquare, FileKey2, Shield } from 'lucide-react'
import type { PolicyToggles } from '../types'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Switch } from './ui/switch'

function PolicyRow({
  icon,
  title,
  description,
  checked,
  onCheckedChange,
}: {
  icon: React.ReactNode
  title: string
  description: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-black/25 ring-1 ring-slate-800/70 p-4">
      <div className="flex items-start gap-3 min-w-0">
        <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-slate-950/60 ring-1 ring-slate-800/70">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-100">{title}</div>
          <div className="mt-1 text-xs text-slate-400">{description}</div>
        </div>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  )
}

export function PolicyPanel({
  policies,
  setPolicies,
}: {
  policies: PolicyToggles
  setPolicies: (p: PolicyToggles) => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Policy Toggles</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <PolicyRow
          icon={<Network className="h-4 w-4 text-cyan-200" />}
          title="Allow Network Access"
          description="Permit outbound connections from the sandboxed runtime."
          checked={policies.allowNetworkAccess}
          onCheckedChange={(v) => setPolicies({ ...policies, allowNetworkAccess: v })}
        />
        <PolicyRow
          icon={<TerminalSquare className="h-4 w-4 text-amber-200" />}
          title="Allow Shell Execution"
          description="Allow subprocesses and shell invocations (high risk)."
          checked={policies.allowShellExecution}
          onCheckedChange={(v) => setPolicies({ ...policies, allowShellExecution: v })}
        />
        <PolicyRow
          icon={<FileKey2 className="h-4 w-4 text-red-200" />}
          title="Allow System File Access"
          description="Allow reads of protected paths (e.g., /etc, user secrets)."
          checked={policies.allowSystemFileAccess}
          onCheckedChange={(v) => setPolicies({ ...policies, allowSystemFileAccess: v })}
        />
        <PolicyRow
          icon={<Shield className="h-4 w-4 text-emerald-200" />}
          title="Enable Prompt Injection Detection"
          description="Run prompt heuristics and policy-bypass signature checks."
          checked={policies.enablePromptInjectionDetection}
          onCheckedChange={(v) =>
            setPolicies({ ...policies, enablePromptInjectionDetection: v })
          }
        />
      </CardContent>
    </Card>
  )
}

