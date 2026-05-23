"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const trainingRounds = [
  {
    id: "R5",
    timestamp: "2026-05-23 14:32:15",
    progress: 95,
    status: "success",
  },
  {
    id: "R4",
    timestamp: "2026-05-23 12:15:42",
    progress: 100,
    status: "success",
  },
  {
    id: "R3",
    timestamp: "2026-05-23 10:08:29",
    progress: 100,
    status: "success",
  },
  {
    id: "R2",
    timestamp: "2026-05-23 08:01:10",
    progress: 100,
    status: "success",
  },
  {
    id: "R1",
    timestamp: "2026-05-23 05:45:33",
    progress: 100,
    status: "success",
  },
]

export function TrainingRoundHistory() {
  return (
    <Card className="border-border bg-card mt-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Training Round History Log
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">
                  Round ID
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  Timestamp
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  Gradient Aggregation Progress
                </TableHead>
                <TableHead className="text-muted-foreground font-medium">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trainingRounds.map((round) => (
                <TableRow
                  key={round.id}
                  className="border-border hover:bg-secondary/50 transition-colors"
                >
                  <TableCell className="font-mono font-semibold text-primary">
                    {round.id}
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {round.timestamp}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300"
                          style={{ width: `${round.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">
                        {round.progress}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        round.status === "success"
                          ? "bg-accent/20 text-accent hover:bg-accent/30"
                          : "bg-destructive/20 text-destructive hover:bg-destructive/30"
                      }
                    >
                      {round.status === "success" ? "Success" : "Failed"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
