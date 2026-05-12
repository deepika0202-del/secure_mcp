import { ShieldCheck, ShieldAlert } from 'lucide-react'
import { Badge } from './ui/badge'

export function Header({ secure }: { secure: boolean }) {
  return (
    <header className="flex flex-col gap-3 rounded-2xl bg-slate-950/40 ring-1 ring-slate-800/70 p-6 backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-500/10 ring-1 ring-emerald-500/20">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-wide text-slate-100">
                Secure MCP
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Zero-Trust Security Wrapper for AI Agents
              </p>
            </div>
          </div>
        </div>

        <Badge variant={secure ? 'success' : 'critical'} className="shrink-0">
          {secure ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5" />
              System Secure
            </>
          ) : (
            <>
              <ShieldAlert className="h-3.5 w-3.5" />
              Action Required
            </>
          )}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span className="rounded-full bg-slate-900/70 px-3 py-1 ring-1 ring-slate-800/70">
          Mode: Zero-Trust / Deny-by-default
        </span>
        <span className="rounded-full bg-slate-900/70 px-3 py-1 ring-1 ring-slate-800/70">
          Telemetry: Syscalls • Sandbox • MCP Traffic • Prompt Heuristics
        </span>
      </div>
    </header>
  )
}

