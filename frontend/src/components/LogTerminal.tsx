import * as React from 'react'
import type { LogEntry, LogLevel } from '../types'
import { cn } from '../lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

function levelColor(level: LogLevel) {
  switch (level) {
    case 'INFO':
      return 'text-cyan-200'
    case 'SUCCESS':
      return 'text-emerald-200'
    case 'WARNING':
      return 'text-amber-200'
    case 'CRITICAL':
      return 'text-red-200'
  }
}

export function LogTerminal({ logs }: { logs: LogEntry[] }) {
  const scrollerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [logs.length])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Terminal Logs</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-2xl bg-black/55 ring-1 ring-slate-800/70 shadow-inner">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800/70 px-4 py-3">
            <div className="text-xs font-medium text-slate-200">secure-mcp://telemetry</div>
            <div className="text-[11px] text-slate-500">autoscroll: on</div>
          </div>
          <div ref={scrollerRef} className="h-[320px] overflow-auto px-4 py-3 font-mono text-xs leading-5">
            {logs.map((l) => (
              <div key={l.id} className="flex gap-3">
                <span className="shrink-0 text-slate-500">[{l.timestamp}]</span>
                <span className={cn('shrink-0 font-semibold', levelColor(l.level))}>{l.level}</span>
                <span className="min-w-0 flex-1 text-slate-200">{l.message}</span>
              </div>
            ))}
            {logs.length === 0 && <div className="text-slate-500">No log entries.</div>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

