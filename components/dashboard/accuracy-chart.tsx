"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"

const accuracyData = [
  { round: "R1", global: 60, dt01: 58, dt02: 62, dt03: 59, target: 85 },
  { round: "R2", global: 68, dt01: 65, dt02: 70, dt03: 67, target: 85 },
  { round: "R3", global: 74, dt01: 72, dt02: 76, dt03: 74, target: 85 },
  { round: "R4", global: 85, dt01: 83, dt02: 87, dt03: 85, target: 85 },
]

export function AccuracyChart() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Global Model Accuracy
          </CardTitle>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">Global Model</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-3 border-t-2 border-dashed border-accent/60" />
              <span className="text-xs text-muted-foreground">DT-01</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-3 border-t-2 border-dashed border-cyan-500/60" />
              <span className="text-xs text-muted-foreground">DT-02</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-0.5 w-3 border-t-2 border-dashed border-blue-500/60" />
              <span className="text-xs text-muted-foreground">DT-03</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-muted-foreground/50" />
              <span className="text-xs text-muted-foreground">Target</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={accuracyData}
              margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="accuracyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.2 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.25 0.01 260)"
                vertical={false}
              />
              <XAxis
                dataKey="round"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              />
              <YAxis
                domain={[50, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0.005 260)",
                  border: "1px solid oklch(0.25 0.01 260)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
                }}
                labelStyle={{ color: "oklch(0.95 0 0)", fontWeight: 600 }}
                itemStyle={{ color: "oklch(0.65 0.2 250)" }}
                formatter={(value: number) => [`${value}%`, "Accuracy"]}
              />
              {/* Target line */}
              <Line
                type="monotone"
                dataKey="target"
                stroke="oklch(0.65 0 0)"
                strokeDasharray="5 5"
                strokeWidth={1}
                dot={false}
              />
              {/* Global Model line with dots */}
              <Line
                type="monotone"
                dataKey="global"
                stroke="oklch(0.65 0.2 250)"
                strokeWidth={3}
                dot={{
                  fill: "oklch(0.16 0.005 260)",
                  stroke: "oklch(0.65 0.2 250)",
                  strokeWidth: 2,
                  r: 6,
                }}
                activeDot={{
                  fill: "oklch(0.65 0.2 250)",
                  stroke: "oklch(0.16 0.005 260)",
                  strokeWidth: 2,
                  r: 8,
                }}
              />
              {/* DT-01 dashed line */}
              <Line
                type="monotone"
                dataKey="dt01"
                stroke="oklch(0.75 0.2 145)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
              {/* DT-02 dashed line */}
              <Line
                type="monotone"
                dataKey="dt02"
                stroke="rgb(34 211 238)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
              {/* DT-03 dashed line */}
              <Line
                type="monotone"
                dataKey="dt03"
                stroke="rgb(59 130 246)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Stats footer */}
        <div className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">+25%</p>
            <p className="text-xs text-muted-foreground">Improvement</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-card-foreground">85%</p>
            <p className="text-xs text-muted-foreground">Current</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">4</p>
            <p className="text-xs text-muted-foreground">Rounds</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
