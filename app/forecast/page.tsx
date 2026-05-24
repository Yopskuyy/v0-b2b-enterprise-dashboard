"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard/header"
import { ForecastControlPanel } from "@/components/dashboard/forecast-control-panel"
import { ForecastChart } from "@/components/dashboard/forecast-chart"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Zap, Activity } from "lucide-react"

export default function ForecastPage() {
  const [simulationActive, setSimulationActive] = useState(false)

  const handleSimulate = (params: any) => {
    setSimulationActive(true)
    // Simulate API call
    setTimeout(() => {
      setSimulationActive(false)
    }, 1500)
  }

  return (
    <DashboardLayout>
      <DashboardHeader />

      <main className="p-6">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Emission Forecasting
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            AI-powered LSTM model for 30-day emission predictions and scenario analysis
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20">
                <TrendingUp className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Forecast Accuracy</p>
                <p className="text-lg font-bold text-primary">89.2%</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/20">
                <Zap className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Model Type</p>
                <p className="text-lg font-bold text-accent">LSTM Neural Network</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex size-10 items-center justify-center rounded-lg bg-cyan-500/20">
                <Activity className="size-5 text-cyan-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="text-lg font-bold text-cyan-500">2 min ago</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content - 2 Columns */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ForecastControlPanel onSimulate={handleSimulate} />
          <ForecastChart />
        </div>
      </main>
    </DashboardLayout>
  )
}
