"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
import { Download } from "lucide-react"

const forecastData = [
  { day: "Day 1", emissions: 1500, upper: 1650, lower: 1350 },
  { day: "Day 2", emissions: 1520, upper: 1680, lower: 1360 },
  { day: "Day 3", emissions: 1580, upper: 1740, lower: 1420 },
  { day: "Day 4", emissions: 1620, upper: 1790, lower: 1450 },
  { day: "Day 5", emissions: 1650, upper: 1820, lower: 1480 },
  { day: "Day 6", emissions: 1700, upper: 1870, lower: 1530 },
  { day: "Day 7", emissions: 1750, upper: 1920, lower: 1580 },
  { day: "Day 8", emissions: 1800, upper: 1970, lower: 1630 },
  { day: "Day 9", emissions: 1820, upper: 1990, lower: 1650 },
  { day: "Day 10", emissions: 1850, upper: 2020, lower: 1680 },
]

export function ForecastChart() {
  const handleExportCSV = () => {
    const csv = [
      ["Day", "Predicted Emissions (tCO2e)", "Upper Confidence", "Lower Confidence"],
      ...forecastData.map((d) => [d.day, d.emissions, d.upper, d.lower]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "forecast-emissions.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Card className="border-border bg-card lg:col-span-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            30-Day Emission Trend Prediction
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-2"
          >
            <Download className="size-3.5" />
            Export to CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={forecastData}
              margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="confidenceGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="oklch(0.75 0.2 145)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="oklch(0.75 0.2 145)" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="trendGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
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
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
                interval={2}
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
                itemStyle={{ color: "oklch(0.65 0.2 250)" }}
              />

              {/* Confidence Interval Area */}
              <Area
                type="monotone"
                dataKey="upper"
                stroke="none"
                fill="url(#confidenceGradient)"
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="lower"
                stroke="none"
                fill="url(#confidenceGradient)"
                isAnimationActive={false}
              />

              {/* Trend Line */}
              <Area
                type="monotone"
                dataKey="emissions"
                stroke="oklch(0.65 0.2 250)"
                strokeWidth={3}
                fill="url(#trendGradient)"
                dot={{
                  fill: "oklch(0.16 0.005 260)",
                  stroke: "oklch(0.65 0.2 250)",
                  strokeWidth: 2,
                  r: 5,
                }}
                activeDot={{
                  fill: "oklch(0.65 0.2 250)",
                  stroke: "oklch(0.16 0.005 260)",
                  strokeWidth: 2,
                  r: 7,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend and Info */}
        <div className="mt-6 grid grid-cols-3 gap-4 rounded-lg border border-border bg-secondary/50 p-4">
          <div>
            <p className="text-xs text-muted-foreground">Predicted Trend</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="size-3 rounded-full bg-primary" />
              <p className="text-sm font-semibold text-primary">Solid Line</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Confidence Interval</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="size-3 rounded-lg bg-accent/30" />
              <p className="text-sm font-semibold text-accent">±15%</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Model Confidence</p>
            <p className="mt-2 text-sm font-semibold text-accent">89%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
