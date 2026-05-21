"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CheckCircle2, Link2, Truck, Copy, Check } from "lucide-react"

interface AuditRecord {
  blockIndex: string
  timestamp: string
  vehicleId: string
  vehicleType: "dump-truck" | "haul-truck"
  fuelRate: number
  co2eq: number
  currentHash: string
  previousHash: string
  status: "verified" | "pending"
}

const auditData: AuditRecord[] = [
  {
    blockIndex: "#007",
    timestamp: "2026-05-21 14:32:18",
    vehicleId: "DT-047",
    vehicleType: "dump-truck",
    fuelRate: 48.2,
    co2eq: 12.4,
    currentHash: "a3f8c2b9e71d4a6f0123456789abcdef01234567e91b",
    previousHash: "7b2e1f4c89a0d3b5e67f8c9a0b1c2d3e4f5a6b7c8d9e",
    status: "verified",
  },
  {
    blockIndex: "#006",
    timestamp: "2026-05-21 14:28:45",
    vehicleId: "HD-012",
    vehicleType: "haul-truck",
    fuelRate: 62.7,
    co2eq: 18.9,
    currentHash: "7b2e1f4c89a0d3b5e67f8c9a0b1c2d3e4f5a6b7c8d9e",
    previousHash: "c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
    status: "verified",
  },
  {
    blockIndex: "#005",
    timestamp: "2026-05-21 14:22:03",
    vehicleId: "DT-023",
    vehicleType: "dump-truck",
    fuelRate: 51.3,
    co2eq: 14.1,
    currentHash: "c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
    previousHash: "e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9",
    status: "verified",
  },
  {
    blockIndex: "#004",
    timestamp: "2026-05-21 14:15:27",
    vehicleId: "HD-008",
    vehicleType: "haul-truck",
    fuelRate: 58.9,
    co2eq: 16.7,
    currentHash: "e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9",
    previousHash: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3",
    status: "verified",
  },
  {
    blockIndex: "#003",
    timestamp: "2026-05-21 14:08:51",
    vehicleId: "DT-047",
    vehicleType: "dump-truck",
    fuelRate: 45.6,
    co2eq: 11.8,
    currentHash: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3",
    previousHash: "f0e1d2c3b4a5968778695a4b3c2d1e0f9a8b7c6d5e4f3",
    status: "verified",
  },
  {
    blockIndex: "#002",
    timestamp: "2026-05-21 14:01:12",
    vehicleId: "HD-019",
    vehicleType: "haul-truck",
    fuelRate: 67.4,
    co2eq: 21.2,
    currentHash: "f0e1d2c3b4a5968778695a4b3c2d1e0f9a8b7c6d5e4f3",
    previousHash: "2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4",
    status: "verified",
  },
  {
    blockIndex: "#001",
    timestamp: "2026-05-21 13:54:38",
    vehicleId: "DT-031",
    vehicleType: "dump-truck",
    fuelRate: 49.8,
    co2eq: 13.2,
    currentHash: "2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4",
    previousHash: "0000000000000000000000000000000000000000genesis",
    status: "verified",
  },
]

function truncateHash(hash: string): string {
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`
}

function HashCell({ hash, label }: { hash: string; label: string }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(hash)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={copyToClipboard}
          className="group flex items-center gap-1.5 rounded px-1.5 py-0.5 font-mono text-xs transition-colors hover:bg-secondary"
        >
          <span className="text-muted-foreground">{label}:</span>
          <span className="text-primary">{truncateHash(hash)}</span>
          {copied ? (
            <Check className="size-3 text-accent" />
          ) : (
            <Copy className="size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs">
        <p className="font-mono text-xs break-all">{hash}</p>
        <p className="mt-1 text-muted-foreground">Click to copy</p>
      </TooltipContent>
    </Tooltip>
  )
}

export function AuditTable() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)

  return (
    <div className="rounded-xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="w-24 text-muted-foreground font-semibold">Block/Index</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Timestamp</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Vehicle ID</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Metrics</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Cryptographic Hashes</TableHead>
            <TableHead className="w-28 text-muted-foreground font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {auditData.map((record, index) => (
            <Tooltip key={record.blockIndex}>
              <TooltipTrigger asChild>
                <TableRow
                  className={`border-border transition-colors cursor-pointer ${
                    hoveredRow === record.blockIndex
                      ? "bg-secondary/80"
                      : "hover:bg-secondary/50"
                  }`}
                  onMouseEnter={() => setHoveredRow(record.blockIndex)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* Block Index */}
                  <TableCell className="font-mono font-bold text-primary">
                    {record.blockIndex}
                  </TableCell>

                  {/* Timestamp */}
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {record.timestamp.split(" ")[0]}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {record.timestamp.split(" ")[1]} UTC
                      </span>
                    </div>
                  </TableCell>

                  {/* Vehicle ID */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-secondary">
                        <Truck className="size-4 text-primary" />
                      </div>
                      <div>
                        <span className="font-mono font-semibold">{record.vehicleId}</span>
                        <p className="text-xs text-muted-foreground capitalize">
                          {record.vehicleType.replace("-", " ")}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Metrics */}
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-16">Fuel Rate:</span>
                        <span className="font-mono text-sm font-medium">{record.fuelRate} L/h</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground w-16">CO2eq:</span>
                        <span className="font-mono text-sm font-medium text-accent">{record.co2eq} T</span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Cryptographic Hashes */}
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <HashCell hash={record.currentHash} label="curr" />
                      <div className="flex items-center gap-1">
                        <Link2 className="size-3 text-muted-foreground rotate-90" />
                        <HashCell hash={record.previousHash} label="prev" />
                      </div>
                    </div>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="border-accent/30 bg-accent/10 text-accent gap-1.5 font-medium"
                    >
                      <CheckCircle2 className="size-3.5" />
                      VERIFIED
                    </Badge>
                  </TableCell>
                </TableRow>
              </TooltipTrigger>
              <TooltipContent side="left" className="w-64 p-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Block Details</span>
                    <Badge variant="outline" className="text-[10px] h-5">
                      {record.blockIndex}
                    </Badge>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Vehicle</p>
                      <p className="font-medium">{record.vehicleId}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <p className="font-medium capitalize">{record.vehicleType.replace("-", " ")}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Fuel Rate</p>
                      <p className="font-medium">{record.fuelRate} L/h</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">CO2 Equivalent</p>
                      <p className="font-medium text-accent">{record.co2eq} Tons</p>
                    </div>
                  </div>
                  <div className="h-px bg-border" />
                  <p className="text-[10px] text-muted-foreground">
                    Recorded at {record.timestamp} UTC
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
