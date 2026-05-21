import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { NetworkVisualization } from "@/components/dashboard/network-visualization"
import { AccuracyChart } from "@/components/dashboard/accuracy-chart"
import { NodesTable } from "@/components/dashboard/nodes-table"
import { Badge } from "@/components/ui/badge"
import { Activity, Zap, Shield } from "lucide-react"

export default function FederatedAIPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="ml-64">
        <DashboardHeader />

        <main className="p-6">
          {/* Status Banner */}
          <div className="mb-6 overflow-hidden rounded-lg border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-1 animate-pulse rounded-full bg-accent/30" />
                  <div className="relative flex size-10 items-center justify-center rounded-full bg-accent/20">
                    <Activity className="size-5 text-accent" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-foreground">
                      Federated Aggregator
                    </h2>
                    <Badge className="bg-accent/20 text-accent hover:bg-accent/30">
                      ACTIVE
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Privacy-preserving distributed model training across mining nodes
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 px-4 py-2">
                  <Zap className="size-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Training Round</p>
                    <p className="text-lg font-bold text-foreground">
                      <span className="text-primary">4</span>
                      <span className="text-muted-foreground">/5</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 px-4 py-2">
                  <Shield className="size-4 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Encryption</p>
                    <p className="text-sm font-semibold text-accent">AES-256</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1 bg-secondary">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                style={{ width: "80%" }}
              />
            </div>
          </div>

          {/* Network Visualization */}
          <div className="mb-6">
            <NetworkVisualization />
          </div>

          {/* Bottom Section - 2 Columns */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AccuracyChart />
            <NodesTable />
          </div>
        </main>
      </div>
    </div>
  )
}
