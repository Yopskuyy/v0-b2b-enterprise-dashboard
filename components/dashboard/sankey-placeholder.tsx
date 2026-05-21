"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info } from "lucide-react"

export function SankeyPlaceholder() {
  return (
    <Card className="h-full bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">
            Emission Sources
          </CardTitle>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Info className="size-4" />
          </button>
        </div>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="relative h-[320px] rounded-lg border border-dashed border-border bg-secondary/30">
          {/* Sankey Diagram Placeholder */}
          <svg
            viewBox="0 0 400 280"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Source nodes - left side */}
            <rect
              x="30"
              y="40"
              width="20"
              height="80"
              rx="4"
              className="fill-primary/80"
            />
            <rect
              x="30"
              y="160"
              width="20"
              height="60"
              rx="4"
              className="fill-chart-3"
            />

            {/* Flow paths */}
            <path
              d="M50 80 C 150 80, 150 60, 250 60"
              fill="none"
              strokeWidth="24"
              className="stroke-primary/30"
              strokeLinecap="round"
            />
            <path
              d="M50 80 C 150 80, 150 120, 250 120"
              fill="none"
              strokeWidth="16"
              className="stroke-primary/20"
              strokeLinecap="round"
            />
            <path
              d="M50 190 C 150 190, 150 180, 250 180"
              fill="none"
              strokeWidth="20"
              className="stroke-chart-3/30"
              strokeLinecap="round"
            />
            <path
              d="M50 190 C 150 190, 150 230, 250 230"
              fill="none"
              strokeWidth="12"
              className="stroke-chart-3/20"
              strokeLinecap="round"
            />

            {/* Target nodes - right side */}
            <rect
              x="250"
              y="40"
              width="20"
              height="40"
              rx="4"
              className="fill-accent/80"
            />
            <rect
              x="250"
              y="100"
              width="20"
              height="40"
              rx="4"
              className="fill-accent/60"
            />
            <rect
              x="250"
              y="160"
              width="20"
              height="40"
              rx="4"
              className="fill-accent/70"
            />
            <rect
              x="250"
              y="220"
              width="20"
              height="30"
              rx="4"
              className="fill-accent/50"
            />

            {/* Labels */}
            <text
              x="28"
              y="30"
              className="fill-foreground text-[11px] font-medium"
              textAnchor="start"
            >
              Mobile Combustion
            </text>
            <text
              x="28"
              y="150"
              className="fill-foreground text-[11px] font-medium"
              textAnchor="start"
            >
              Stationary
            </text>

            <text
              x="280"
              y="65"
              className="fill-muted-foreground text-[10px]"
              textAnchor="start"
            >
              Scope 1
            </text>
            <text
              x="280"
              y="125"
              className="fill-muted-foreground text-[10px]"
              textAnchor="start"
            >
              Scope 2
            </text>
            <text
              x="280"
              y="185"
              className="fill-muted-foreground text-[10px]"
              textAnchor="start"
            >
              Scope 3 Up
            </text>
            <text
              x="280"
              y="240"
              className="fill-muted-foreground text-[10px]"
              textAnchor="start"
            >
              Scope 3 Down
            </text>
          </svg>

          {/* Overlay badge */}
          <div className="absolute bottom-3 right-3 rounded-md bg-secondary/80 px-2 py-1 text-xs text-muted-foreground backdrop-blur-sm">
            Sankey Diagram Placeholder
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-sm bg-primary/80" />
            <span className="text-muted-foreground">Mobile Combustion</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-sm bg-chart-3" />
            <span className="text-muted-foreground">Stationary Sources</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
