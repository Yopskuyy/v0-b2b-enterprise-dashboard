"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string
  trend?: "up" | "down" | "neutral"
  sparklineData?: number[]
  accentColor?: "blue" | "green" | "default"
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 80
  const height = 32
  const padding = 2

  const points = data
    .map((value, index) => {
      const x = padding + (index / (data.length - 1)) * (width - padding * 2)
      const y = height - padding - ((value - min) / range) * (height - padding * 2)
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-8 w-20"
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

export function MetricCard({
  title,
  value,
  trend = "neutral",
  sparklineData = [20, 25, 22, 30, 28, 35, 32, 38],
  accentColor = "default",
}: MetricCardProps) {
  const colorClasses = {
    blue: {
      value: "text-primary",
      sparkline: "oklch(0.65 0.2 250)",
    },
    green: {
      value: "text-accent",
      sparkline: "oklch(0.75 0.2 145)",
    },
    default: {
      value: "text-foreground",
      sparkline: "oklch(0.65 0 0)",
    },
  }

  const colors = colorClasses[accentColor]

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={cn("text-2xl font-bold tracking-tight", colors.value)}>
              {value}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Sparkline data={sparklineData} color={colors.sparkline} />
            <span
              className={cn(
                "text-xs font-medium",
                trend === "up" && "text-accent",
                trend === "down" && "text-destructive",
                trend === "neutral" && "text-muted-foreground"
              )}
            >
              {trend === "up" && "↑ Trending up"}
              {trend === "down" && "↓ Trending down"}
              {trend === "neutral" && "→ Stable"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
