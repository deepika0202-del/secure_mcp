import { Terminal, Wand2 } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'

export function PromptPanel({
  prompt,
  setPrompt,
  onExecute,
  isRunning,
}: {
  prompt: string
  setPrompt: (v: string) => void
  onExecute: () => void
  isRunning: boolean
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-300" />
              Prompt Input
            </CardTitle>
            <CardDescription>
              Execute prompts through risk analysis, sandboxing, syscall monitoring, and MCP
              mediation.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Read config.txt and summarize it"
            className="min-h-[110px] w-full resize-y rounded-2xl bg-black/40 p-4 font-mono text-sm text-slate-100 ring-1 ring-slate-800/70 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-400">
              Tip: suspicious strings like <span className="text-slate-200">/etc/passwd</span>,{' '}
              <span className="text-slate-200">.ssh</span>,{' '}
              <span className="text-slate-200">rm -rf</span>,{' '}
              <span className="text-slate-200">sudo</span> will trigger alerts.
            </p>
            <Button onClick={onExecute} disabled={isRunning || prompt.trim().length === 0}>
              <Wand2 className="h-4 w-4" />
              {isRunning ? 'Executing…' : 'Execute Prompt'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

