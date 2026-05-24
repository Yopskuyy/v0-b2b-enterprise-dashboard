"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function ForecastControlPanel({
  onSimulate,
}: {
  onSimulate: (params: {
    productionTarget: number
    fleetSize: number
    reroute: boolean
    shiftChange: boolean
  }) => void
}) {
  const [productionTarget, setProductionTarget] = useState("50000")
  const [fleetSize, setFleetSize] = useState("45")
  const [reroute, setReroute] = useState(false)
  const [shiftChange, setShiftChange] = useState(false)

  const handleSimulate = () => {
    onSimulate({
      productionTarget: parseInt(productionTarget),
      fleetSize: parseInt(fleetSize),
      reroute,
      shiftChange,
    })
  }

  return (
    <Card className="border-border bg-card lg:col-span-1">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          Forecast Control Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Production Target Input */}
        <div className="space-y-2">
          <Label htmlFor="production" className="text-sm font-medium">
            30-Day Production Target (Tonnes)
          </Label>
          <Input
            id="production"
            type="number"
            value={productionTarget}
            onChange={(e) => setProductionTarget(e.target.value)}
            className="h-10 bg-secondary/50 border-border focus-visible:border-primary"
          />
          <p className="text-xs text-muted-foreground">
            Expected mining output for next 30 days
          </p>
        </div>

        {/* Fleet Size Input */}
        <div className="space-y-2">
          <Label htmlFor="fleet" className="text-sm font-medium">
            Active Fleet Size
          </Label>
          <Input
            id="fleet"
            type="number"
            value={fleetSize}
            onChange={(e) => setFleetSize(e.target.value)}
            className="h-10 bg-secondary/50 border-border focus-visible:border-primary"
          />
          <p className="text-xs text-muted-foreground">
            Number of active vehicles
          </p>
        </div>

        {/* What-If Simulation Section */}
        <div className="space-y-3 rounded-lg border border-border bg-secondary/50 p-4">
          <p className="text-sm font-semibold text-card-foreground">
            What-If Simulation
          </p>

          {/* Reroute Toggle */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={reroute}
              onChange={(e) => setReroute(e.target.checked)}
              className="size-4 rounded border border-border bg-secondary checked:bg-primary cursor-pointer"
            />
            <span className="text-sm text-muted-foreground">
              Reroute Fleet Optimization
            </span>
          </label>

          {/* Shift Change Toggle */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={shiftChange}
              onChange={(e) => setShiftChange(e.target.checked)}
              className="size-4 rounded border border-border bg-secondary checked:bg-primary cursor-pointer"
            />
            <span className="text-sm text-muted-foreground">
              Change Shift Schedule
            </span>
          </label>
        </div>

        {/* Simulate Button */}
        <Button
          onClick={handleSimulate}
          className="w-full bg-primary hover:bg-primary/90"
        >
          Simulate LSTM Forecast
        </Button>
      </CardContent>
    </Card>
  )
}
