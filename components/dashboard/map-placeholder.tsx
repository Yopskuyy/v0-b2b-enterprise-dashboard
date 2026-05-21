"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Maximize2, Layers, RefreshCw } from "lucide-react"

export function MapPlaceholder() {
  return (
    <Card className="h-full bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Live Spatial Emission Hotspots
            </CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              Real-time monitoring across mining sites
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex size-8 items-center justify-center rounded-md border border-border bg-secondary/50 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              <Layers className="size-4" />
            </button>
            <button className="flex size-8 items-center justify-center rounded-md border border-border bg-secondary/50 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              <RefreshCw className="size-4" />
            </button>
            <button className="flex size-8 items-center justify-center rounded-md border border-border bg-secondary/50 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              <Maximize2 className="size-4" />
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-6">
        <div className="relative h-[320px] overflow-hidden rounded-lg border border-dashed border-border bg-secondary/30">
          {/* Map Grid Pattern */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(oklch(0.65 0.2 250 / 0.3) 1px, transparent 1px),
                linear-gradient(90deg, oklch(0.65 0.2 250 / 0.3) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Placeholder hotspot markers */}
          <div className="absolute left-[20%] top-[30%]">
            <div className="relative">
              <div className="absolute size-12 animate-ping rounded-full bg-destructive/20" />
              <div className="relative size-4 rounded-full border-2 border-background bg-destructive shadow-lg shadow-destructive/50" />
            </div>
            <div className="mt-1 rounded bg-secondary/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              Site A - High
            </div>
          </div>

          <div className="absolute left-[55%] top-[45%]">
            <div className="relative">
              <div className="absolute size-10 animate-ping rounded-full bg-primary/20" style={{ animationDelay: "0.5s" }} />
              <div className="relative size-3.5 rounded-full border-2 border-background bg-primary shadow-lg shadow-primary/50" />
            </div>
            <div className="mt-1 rounded bg-secondary/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              Site B - Medium
            </div>
          </div>

          <div className="absolute left-[75%] top-[60%]">
            <div className="relative">
              <div className="absolute size-8 animate-ping rounded-full bg-accent/20" style={{ animationDelay: "1s" }} />
              <div className="relative size-3 rounded-full border-2 border-background bg-accent shadow-lg shadow-accent/50" />
            </div>
            <div className="mt-1 rounded bg-secondary/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              Site C - Low
            </div>
          </div>

          <div className="absolute left-[35%] top-[70%]">
            <div className="relative">
              <div className="absolute size-10 animate-ping rounded-full bg-primary/20" style={{ animationDelay: "1.5s" }} />
              <div className="relative size-3.5 rounded-full border-2 border-background bg-primary shadow-lg shadow-primary/50" />
            </div>
            <div className="mt-1 rounded bg-secondary/90 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              Site D - Medium
            </div>
          </div>

          {/* Center placeholder text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-lg border border-border bg-card/90 px-4 py-3 text-center backdrop-blur-sm">
              <p className="text-sm font-medium text-foreground">
                Geographic Map Area
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Integrate mapping library here
              </p>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-destructive" />
              <span className="text-muted-foreground">High (&gt;500 tCO2)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">Medium (100-500)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-3 rounded-full bg-accent" />
              <span className="text-muted-foreground">Low (&lt;100)</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <div className="size-2 animate-pulse rounded-full bg-accent" />
            Live updating
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
