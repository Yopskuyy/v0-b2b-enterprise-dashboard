"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const dailyData = [
  { date: "May 1", emissions: 280 },
  { date: "May 2", emissions: 295 },
  { date: "May 3", emissions: 275 },
  { date: "May 4", emissions: 310 },
  { date: "May 5", emissions: 305 },
  { date: "May 6", emissions: 290 },
  { date: "May 7", emissions: 315 },
]

const weeklyData = [
  { week: "W1", emissions: 2100 },
  { week: "W2", emissions: 2250 },
  { week: "W3", emissions: 2180 },
  { week: "W4", emissions: 2320 },
]

const monthlyData = [
  { month: "Jan", emissions: 8500 },
  { month: "Feb", emissions: 8200 },
  { month: "Mar", emissions: 9100 },
  { month: "Apr", emissions: 8800 },
  { month: "May", emissions: 9200 },
]

type TimeFrame = "daily" | "weekly" | "monthly"

export function EmissionHistoryChart() {
  const [timeframe, setTimeframe] = useState<TimeFrame>("daily")

  const getData = () => {
    switch (timeframe) {
      case "weekly":
        return weeklyData
      case "monthly":
        return monthlyData
      default:
        return dailyData
    }
  }

  const getXAxisKey = () => {
    switch (timeframe) {
      case "weekly":
        return "week"
      case "monthly":
        return "month"
      default:
        return "date"
    }
  }

  return (
    <Card className="border-border bg-card lg:col-span-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Carbon Emission History
          </CardTitle>
          <div className="flex items-center gap-2">
            {(["daily", "weekly", "monthly"] as const).map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeframe(tf)}
                className="text-xs"
              >
                {tf.charAt(0).toUpperCase() + tf.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={getData()}
              margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="emissionGradient" x1="0" y1="0" x2="0" y2="1">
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
                dataKey={getXAxisKey()}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.16 0.005 260)",
                  border: "1px solid oklch(0.25 0.01 260)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
                }}
                labelStyle={{ color: "oklch(0.95 0 0)", fontWeight: 600 }}
                itemStyle={{ color: "oklch(0.75 0.2 145)" }}
                formatter={(value: number) => [`${value} tCO2`, "Emissions"]}
              />
              <Area
                type="monotone"
                dataKey="emissions"
                stroke="oklch(0.65 0.2 250)"
                strokeWidth={3}
                fill="url(#emissionGradient)"
                dot={{
                  fill: "oklch(0.16 0.005 260)",
                  stroke: "oklch(0.65 0.2 250)",
                  strokeWidth: 2,
                  r: 4,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
