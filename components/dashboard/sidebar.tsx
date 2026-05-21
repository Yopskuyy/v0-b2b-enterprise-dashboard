"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  BrainCircuit,
  ClipboardList,
  FileOutput,
  Leaf,
} from "lucide-react"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: BrainCircuit, label: "Federated AI", href: "/federated-ai" },
  { icon: ClipboardList, label: "Audit Trail", href: "/audit-trail" },
  { icon: FileOutput, label: "SRUK Export", href: "/sruk-export" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
          <Leaf className="size-5 text-primary-foreground" />
        </div>
        <div>
          <span className="text-lg font-semibold text-sidebar-foreground">
            CarbonScope
          </span>
          <p className="text-xs text-muted-foreground">Mining Enterprise</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-primary"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4">
        <div className="rounded-lg bg-secondary/50 p-3">
          <p className="text-xs font-medium text-muted-foreground">
            Compliance Status
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div className="size-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">
              ISO 14064 Compliant
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
