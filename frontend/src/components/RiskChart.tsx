import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

export function RiskChart({
  data,
}: {
  data: Array<{ name: 'Low' | 'Medium' | 'High' | 'Critical'; value: number }>
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="min-w-0 h-[260px] rounded-2xl bg-black/25 ring-1 ring-slate-800/70 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 14, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: 'rgba(226,232,240,0.8)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
                tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              />
              <YAxis
                tick={{ fill: 'rgba(226,232,240,0.6)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
                tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
              />
              <Tooltip
                contentStyle={{
                  background: 'rgba(2,6,23,0.92)',
                  border: '1px solid rgba(51,65,85,0.7)',
                  borderRadius: 14,
                  color: 'rgba(226,232,240,0.9)',
                }}
                cursor={{ fill: 'rgba(16,185,129,0.08)' }}
              />
              <Bar dataKey="value" radius={[12, 12, 6, 6]} fill="rgba(16,185,129,0.55)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

