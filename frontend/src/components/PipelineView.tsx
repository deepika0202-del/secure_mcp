import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Cpu,
  Database,
  FileTerminal,
  ShieldAlert,
  ShieldCheck,
  Webhook,
} from 'lucide-react'
import type { PipelineStep, PipelineState } from '../types'
import { cn } from '../lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

function stateClasses(state: PipelineState) {
  switch (state) {
    case 'pending':
      return 'bg-slate-950/40 ring-slate-800/70 text-slate-200'
    case 'running':
      return 'bg-cyan-500/10 ring-cyan-500/25 text-cyan-100'
    case 'success':
      return 'bg-emerald-500/10 ring-emerald-500/25 text-emerald-100'
    case 'blocked':
      return 'bg-red-500/10 ring-red-500/25 text-red-100'
  }
}

function stateIcon(state: PipelineState) {
  if (state === 'success') return CheckCircle2
  if (state === 'blocked') return ShieldAlert
  if (state === 'running') return CircleDashed
  return ShieldCheck
}

function stepIcon(key: PipelineStep['key']) {
  switch (key) {
    case 'prompt':
      return FileTerminal
    case 'risk':
      return ShieldCheck
    case 'sandbox':
      return Database
    case 'syscall':
      return Cpu
    case 'mcp':
      return Webhook
    case 'result':
      return CheckCircle2
  }
}

export function PipelineView({ steps }: { steps: PipelineStep[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Execution Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <div className="hidden xl:flex items-center justify-between gap-3">
            {steps.map((s, idx) => {
              const Icon = stepIcon(s.key)
              const StateIcon = stateIcon(s.state)
              const isRunning = s.state === 'running'
              return (
                <div key={s.key} className="flex items-center gap-3">
                  <div
                    className={cn(
                      'relative flex h-14 w-40 items-center gap-3 rounded-2xl px-4 ring-1',
                      stateClasses(s.state)
                    )}
                  >
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-black/25 ring-1 ring-white/5">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold tracking-wide">{s.label}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-300/80">
                        <StateIcon className={cn('h-3.5 w-3.5', isRunning && 'animate-spin')} />
                        {s.state.toUpperCase()}
                      </div>
                    </div>
                    <AnimatePresence>
                      {isRunning && (
                        <motion.div
                          key="pulse"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 rounded-2xl"
                        >
                          <motion.div
                            className="absolute inset-0 rounded-2xl"
                            animate={{ opacity: [0.15, 0.35, 0.15] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                              background:
                                'radial-gradient(500px 120px at 30% 50%, rgba(34, 211, 238, 0.22), transparent 60%)',
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-slate-600" />
                  )}
                </div>
              )
            })}
          </div>

          <div className="xl:hidden grid grid-cols-1 gap-3 sm:grid-cols-2">
            {steps.map((s) => {
              const Icon = stepIcon(s.key)
              const StateIcon = stateIcon(s.state)
              const isRunning = s.state === 'running'
              return (
                <div
                  key={s.key}
                  className={cn('relative flex items-center gap-3 rounded-2xl px-4 py-3 ring-1', stateClasses(s.state))}
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-black/25 ring-1 ring-white/5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold tracking-wide">{s.label}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-300/80">
                      <StateIcon className={cn('h-3.5 w-3.5', isRunning && 'animate-spin')} />
                      {s.state.toUpperCase()}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

