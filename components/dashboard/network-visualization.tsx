"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Server, Database, RefreshCw } from "lucide-react"

const clientNodes = [
  { id: "DT-01", status: "syncing", position: "top" },
  { id: "DT-02", status: "syncing", position: "left" },
  { id: "DT-03", status: "syncing", position: "right" },
]

export function NetworkVisualization() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Live Node Training
          </CardTitle>
          <Badge variant="outline" className="border-primary/50 text-primary">
            <RefreshCw className="mr-1 size-3 animate-spin" />
            Real-time
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative flex h-80 items-center justify-center">
          {/* Connection Lines SVG */}
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 400 320"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Animated connection lines */}
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="oklch(0.65 0.2 250)" stopOpacity="0.2" />
                <stop offset="50%" stopColor="oklch(0.65 0.2 250)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="oklch(0.65 0.2 250)" stopOpacity="0.2" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Line to top node (DT-01) */}
            <line
              x1="200"
              y1="160"
              x2="200"
              y2="60"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              filter="url(#glow)"
              className="animate-pulse"
            />

            {/* Line to left node (DT-02) */}
            <line
              x1="200"
              y1="160"
              x2="80"
              y2="240"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              filter="url(#glow)"
              className="animate-pulse"
              style={{ animationDelay: "0.3s" }}
            />

            {/* Line to right node (DT-03) */}
            <line
              x1="200"
              y1="160"
              x2="320"
              y2="240"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              filter="url(#glow)"
              className="animate-pulse"
              style={{ animationDelay: "0.6s" }}
            />

            {/* Data flow particles - top */}
            <circle r="4" fill="oklch(0.75 0.2 145)" filter="url(#glow)">
              <animateMotion dur="2s" repeatCount="indefinite">
                <mpath href="#pathTop" />
              </animateMotion>
            </circle>
            <path id="pathTop" d="M200,60 L200,160" fill="none" />

            {/* Data flow particles - left */}
            <circle r="4" fill="oklch(0.75 0.2 145)" filter="url(#glow)">
              <animateMotion dur="2s" repeatCount="indefinite" begin="0.7s">
                <mpath href="#pathLeft" />
              </animateMotion>
            </circle>
            <path id="pathLeft" d="M80,240 L200,160" fill="none" />

            {/* Data flow particles - right */}
            <circle r="4" fill="oklch(0.75 0.2 145)" filter="url(#glow)">
              <animateMotion dur="2s" repeatCount="indefinite" begin="1.4s">
                <mpath href="#pathRight" />
              </animateMotion>
            </circle>
            <path id="pathRight" d="M320,240 L200,160" fill="none" />
          </svg>

          {/* Central Server */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="absolute -inset-4 animate-ping rounded-full bg-primary/20" />
              <div className="absolute -inset-2 rounded-full bg-primary/30" />
              <div className="relative flex size-20 flex-col items-center justify-center rounded-full border-2 border-primary bg-card">
                <Server className="size-8 text-primary" />
                <span className="mt-1 text-[10px] font-bold text-primary">AGGREGATOR</span>
              </div>
            </div>
          </div>

          {/* Client Node - Top (DT-01) */}
          <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2">
            <ClientNode id="DT-01" />
          </div>

          {/* Client Node - Bottom Left (DT-02) */}
          <div className="absolute bottom-4 left-12 z-10">
            <ClientNode id="DT-02" />
          </div>

          {/* Client Node - Bottom Right (DT-03) */}
          <div className="absolute bottom-4 right-12 z-10">
            <ClientNode id="DT-03" />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center gap-6 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">Central Server</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-accent" />
            <span className="text-xs text-muted-foreground">Data Transfer</span>
          </div>
          <div className="flex items-center gap-2">
            <Database className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Client Node</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ClientNode({ id }: { id: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <div className="flex size-14 items-center justify-center rounded-lg border border-border bg-secondary">
          <Database className="size-6 text-muted-foreground" />
        </div>
        <div className="absolute -bottom-1 -right-1 size-3 animate-pulse rounded-full bg-accent" />
      </div>
      <div className="text-center">
        <span className="block text-xs font-mono font-semibold text-card-foreground">
          {id}
        </span>
        <Badge
          variant="outline"
          className="mt-1 border-accent/50 text-[10px] text-accent"
        >
          <RefreshCw className="mr-1 size-2 animate-spin" />
          Syncing...
        </Badge>
      </div>
    </div>
  )
}
