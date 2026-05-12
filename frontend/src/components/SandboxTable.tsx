import type { SandboxContainer } from '../types'
import { Badge } from './ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

function statusVariant(status: SandboxContainer['status']) {
  if (status === 'RUNNING') return 'info' as const
  if (status === 'STOPPED') return 'neutral' as const
  if (status === 'BLOCKED') return 'critical' as const
  return 'neutral' as const
}

export function SandboxTable({ containers }: { containers: SandboxContainer[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sandbox Monitor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-hidden rounded-2xl ring-1 ring-slate-800/70">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/60 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Container ID</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">CPU</th>
                <th className="px-4 py-3">Memory</th>
                <th className="px-4 py-3">Network Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-black/20">
              {containers.map((c) => (
                <tr key={c.id} className="text-slate-200">
                  <td className="px-4 py-3 font-mono text-xs">{c.id}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                  </td>
                  <td className="px-4 py-3">{c.cpuUsagePct.toFixed(1)}%</td>
                  <td className="px-4 py-3">{c.memoryUsageMb.toFixed(0)} MB</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-900/70 px-3 py-1 text-xs ring-1 ring-slate-800/70">
                      {c.networkPolicy}
                    </span>
                  </td>
                </tr>
              ))}
              {containers.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-sm text-slate-500" colSpan={5}>
                    No containers.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

