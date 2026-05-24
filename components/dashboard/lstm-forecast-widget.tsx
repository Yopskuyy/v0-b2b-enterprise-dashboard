"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export function LSTMForecastWidget() {
  return (
    <Card className="border-border bg-card lg:col-span-1 flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-card-foreground">
          LSTM Forecast Preview
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col justify-between flex-1">
        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-secondary/50 p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  30-Day Prediction
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-accent">45,200</p>
                  <p className="text-sm text-muted-foreground">tCO2e</p>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-accent/20 px-2.5 py-1">
                <ArrowUpRight className="size-3 text-accent" />
                <span className="text-xs font-semibold text-accent">+2.3%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-border bg-secondary/50 p-3">
              <p className="text-xs text-muted-foreground">Confidence</p>
              <p className="mt-1 text-lg font-bold text-primary">92%</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/50 p-3">
              <p className="text-xs text-muted-foreground">Trend</p>
              <p className="mt-1 text-lg font-bold text-accent">Increasing</p>
            </div>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>
              <span className="font-medium">Model:</span> LSTM Neural Network
            </p>
            <p>
              <span className="font-medium">Dataset:</span> 18 months historical
            </p>
            <p>
              <span className="font-medium">Updated:</span> 2 minutes ago
            </p>
          </div>
        </div>

        <Button className="w-full mt-6 bg-primary hover:bg-primary/90">
          View Detailed Forecast
        </Button>
      </CardContent>
    </Card>
  )
}
