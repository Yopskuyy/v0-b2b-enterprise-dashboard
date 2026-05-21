import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { MetricCard } from "@/components/dashboard/metric-card"
import { SankeyPlaceholder } from "@/components/dashboard/sankey-placeholder"
import { MapPlaceholder } from "@/components/dashboard/map-placeholder"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="pl-64">
        {/* Header */}
        <DashboardHeader />

        {/* Page Content */}
        <main className="p-6">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Carbon Emissions Overview
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Monitor and analyze mining operations carbon footprint in real-time
            </p>
          </div>

          {/* Top Row Metrics */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <MetricCard
              title="Total Emissions"
              value="2,847 tCO2"
              trend="down"
              sparklineData={[32, 30, 35, 28, 33, 29, 26, 28]}
              accentColor="blue"
            />
            <MetricCard
              title="Target Deviation"
              value="-12.3%"
              trend="up"
              sparklineData={[15, 12, 18, 10, 14, 8, 12, 8]}
              accentColor="green"
            />
            <MetricCard
              title="Carbon Credits"
              value="+143"
              trend="up"
              sparklineData={[100, 110, 108, 125, 120, 135, 140, 143]}
              accentColor="green"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-[40%_1fr]">
            <SankeyPlaceholder />
            <MapPlaceholder />
          </div>
        </main>
      </div>
    </div>
  )
}
