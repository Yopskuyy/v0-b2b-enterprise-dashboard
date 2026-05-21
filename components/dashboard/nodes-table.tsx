"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Activity, Database, Clock } from "lucide-react"

const nodesData = [
  {
    id: "DT-01",
    name: "Drilling Tower Alpha",
    datasetSize: "2.4M",
    trainingLoss: 0.023,
    latency: 12,
    status: "active",
  },
  {
    id: "DT-02",
    name: "Processing Plant Beta",
    datasetSize: "1.8M",
    trainingLoss: 0.031,
    latency: 18,
    status: "active",
  },
  {
    id: "DT-03",
    name: "Transport Hub Gamma",
    datasetSize: "3.1M",
    trainingLoss: 0.019,
    latency: 24,
    status: "active",
  },
]

function getLatencyColor(latency: number) {
  if (latency <= 15) return "text-accent"
  if (latency <= 25) return "text-yellow-400"
  return "text-destructive"
}

function getLossIndicator(loss: number) {
  if (loss <= 0.02) return { color: "text-accent", label: "Excellent" }
  if (loss <= 0.03) return { color: "text-primary", label: "Good" }
  return { color: "text-yellow-400", label: "Fair" }
}

export function NodesTable() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-card-foreground">
            Connected Nodes
          </CardTitle>
          <Badge variant="secondary" className="bg-secondary text-muted-foreground">
            {nodesData.length} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Node</TableHead>
              <TableHead className="text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Database className="size-3" />
                  Dataset
                </div>
              </TableHead>
              <TableHead className="text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Activity className="size-3" />
                  Loss
                </div>
              </TableHead>
              <TableHead className="text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="size-3" />
                  Latency
                </div>
              </TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {nodesData.map((node) => {
              const lossIndicator = getLossIndicator(node.trainingLoss)
              return (
                <TableRow key={node.id} className="border-border">
                  <TableCell>
                    <div>
                      <span className="font-mono font-semibold text-card-foreground">
                        {node.id}
                      </span>
                      <p className="text-xs text-muted-foreground">{node.name}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-card-foreground">
                      {node.datasetSize}
                    </span>
                    <span className="ml-1 text-xs text-muted-foreground">records</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-mono ${lossIndicator.color}`}>
                        {node.trainingLoss.toFixed(3)}
                      </span>
                      <span className={`text-xs ${lossIndicator.color}`}>
                        {lossIndicator.label}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-mono ${getLatencyColor(node.latency)}`}>
                      {node.latency}ms
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="size-2 animate-pulse rounded-full bg-accent" />
                      <span className="text-xs text-accent">Online</span>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>

        {/* Summary footer */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <Database className="size-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Total: <span className="font-semibold text-card-foreground">7.3M</span> records
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="size-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Avg Loss: <span className="font-semibold text-accent">0.024</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Avg Latency: <span className="font-semibold text-primary">18ms</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
