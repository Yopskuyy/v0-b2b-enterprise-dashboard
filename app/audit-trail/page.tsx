"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DashboardHeader } from "@/components/dashboard/header"
import { AuditTable } from "@/components/dashboard/audit-table"
import { AuditPagination } from "@/components/dashboard/audit-pagination"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  ShieldCheck,
  Lock,
  Database,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

export default function AuditTrailPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [pitArea, setPitArea] = useState("all")
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<
    "idle" | "verifying" | "success" | "error"
  >("idle")

  const handleVerifyIntegrity = async () => {
    setIsVerifying(true)
    setVerificationStatus("verifying")

    // Simulate verification process
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsVerifying(false)
    setVerificationStatus("success")

    // Reset status after 3 seconds
    setTimeout(() => setVerificationStatus("idle"), 3000)
  }

  return (
    <DashboardLayout>
      <DashboardHeader />

      <main className="flex-1 p-6">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Emission Audit Trail
              </h1>
              <p className="mt-1 text-muted-foreground">
                Cryptographically secured logs for regulatory compliance
              </p>
            </div>

            {/* Ledger Stats */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
                <Database className="size-4 text-primary" />
                <span className="text-sm font-medium">847 Blocks</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2">
                <Lock className="size-4 text-accent" />
                <span className="text-sm font-medium">SHA-256</span>
              </div>
            </div>
          </div>

          {/* Search and Actions Bar */}
          <div className="mt-6 flex items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Filter by Vehicle ID or Hash..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 bg-secondary/50 pl-10 border-border focus-visible:border-primary font-mono"
              />
            </div>

            {/* Pit Area Select */}
            <Select value={pitArea} onValueChange={setPitArea}>
              <SelectTrigger className="w-48 h-10 bg-secondary/50 border-border focus-visible:border-primary">
                <SelectValue placeholder="Select pit area" />
              </SelectTrigger>
              <SelectContent className="bg-secondary border-border">
                <SelectItem value="all">All Mining Areas</SelectItem>
                <SelectItem value="site-a">Site A - North Sector</SelectItem>
                <SelectItem value="site-b">Site B - South Sector</SelectItem>
                <SelectItem value="west-block">West Block</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter badges */}
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="border-border bg-secondary/50 text-muted-foreground cursor-pointer hover:border-primary hover:text-primary transition-colors"
              >
                All Vehicles
              </Badge>
              <Badge
                variant="outline"
                className="border-border bg-secondary/50 text-muted-foreground cursor-pointer hover:border-primary hover:text-primary transition-colors"
              >
                Last 24h
              </Badge>
              <Badge
                variant="outline"
                className="border-accent/30 bg-accent/10 text-accent cursor-pointer"
              >
                Verified Only
              </Badge>
            </div>

            {/* Verify Button */}
            <Button
              onClick={handleVerifyIntegrity}
              disabled={isVerifying}
              className={`gap-2 min-w-48 ${
                verificationStatus === "success"
                  ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                  : verificationStatus === "error"
                  ? "bg-destructive hover:bg-destructive/90"
                  : "bg-primary hover:bg-primary/90"
              }`}
            >
              {verificationStatus === "verifying" ? (
                <>
                  <div className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Verifying...
                </>
              ) : verificationStatus === "success" ? (
                <>
                  <CheckCircle2 className="size-4" />
                  Integrity Verified
                </>
              ) : verificationStatus === "error" ? (
                <>
                  <AlertCircle className="size-4" />
                  Verification Failed
                </>
              ) : (
                <>
                  <ShieldCheck className="size-4" />
                  Verify Ledger Integrity
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Blockchain Info Banner */}
        <div className="mb-4 flex items-center justify-between rounded-lg border border-border bg-gradient-to-r from-secondary/80 to-secondary/40 px-4 py-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium">Chain Active</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Latest Block:</span>
              <code className="font-mono text-primary">#007</code>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Genesis:</span>
              <code className="font-mono text-muted-foreground">2026-05-01 00:00:00</code>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Lock className="size-3.5 text-accent" />
            <span className="text-muted-foreground">Tamper-evident ledger</span>
          </div>
        </div>

        {/* Audit Table */}
        <div className="rounded-xl border border-border overflow-hidden">
          <AuditTable />
          <AuditPagination
            currentPage={currentPage}
            totalPages={12}
            totalRecords={847}
            onPageChange={setCurrentPage}
          />
        </div>

        {/* Footer Info */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>Last sync: 2 minutes ago</span>
            <div className="h-3 w-px bg-border" />
            <span>Consensus: Proof of Authority</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-3.5 text-accent" />
            <span>ISO 14064-1:2018 Compliant</span>
          </div>
        </div>
      </main>
    </DashboardLayout>
  )
}
