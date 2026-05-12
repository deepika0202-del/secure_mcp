import { Bell, ShieldAlert } from 'lucide-react'
import type { Alert } from '../types'
import { Badge } from './ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

function sevVariant(sev: Alert['severity']) {
  switch (sev) {
    case 'LOW':
      return 'success' as const
    case 'MEDIUM':
      return 'warning' as const
    case 'HIGH':
      return 'critical' as const
    case 'CRITICAL':
      return 'critical' as const
  }
}

export function AlertsPanel({ alerts }: { alerts: Alert[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-amber-200" />
          Security Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {alerts.slice(0, 6).map((a) => (
            <div
              key={a.id}
              className="rounded-2xl bg-black/25 ring-1 ring-slate-800/70 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-red-200" />
                    <div className="truncate text-sm font-semibold text-slate-100">
                      {a.title}
                    </div>
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{a.description}</div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    {a.timestamp} • source: {a.source}
                  </div>
                </div>
                <Badge variant={sevVariant(a.severity)} className="shrink-0">
                  {a.severity}
                </Badge>
              </div>
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="rounded-2xl bg-black/25 ring-1 ring-slate-800/70 p-6 text-sm text-slate-500">
              No active alerts.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

