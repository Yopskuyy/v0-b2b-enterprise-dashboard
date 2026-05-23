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
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useSidebar } from "./sidebar-context"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: BrainCircuit, label: "Federated AI", href: "/federated-ai" },
  { icon: ClipboardList, label: "Audit Trail", href: "/audit-trail" },
  { icon: Leaf, label: "Emission Forecasting", href: "/forecast" },
  { icon: FileOutput, label: "SRUK Export", href: "/sruk-export" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { isCollapsed, toggleSidebar } = useSidebar()

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-sidebar transition-all duration-300 ease-in-out",
          isCollapsed ? "w-[72px]" : "w-64"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-border px-4">
          <div
            className={cn(
              "flex items-center gap-3 overflow-hidden",
              isCollapsed && "justify-center"
            )}
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Leaf className="size-5 text-primary-foreground" />
            </div>
            <div
              className={cn(
                "overflow-hidden transition-all duration-300",
                isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
              )}
            >
              <span className="whitespace-nowrap text-lg font-semibold text-sidebar-foreground">
                CarbonLedger AI
              </span>
              <p className="whitespace-nowrap text-xs text-muted-foreground">
                Mining Enterprise
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const linkContent = (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-primary"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  isCollapsed && "justify-center px-0"
                )}
              >
                <item.icon className="size-5 shrink-0" />
                <span
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            )

            if (isCollapsed) {
              return (
                <Tooltip key={item.label}>
                  <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return linkContent
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-3">
          <div
            className={cn(
              "overflow-hidden rounded-lg bg-secondary/50 p-3 transition-all duration-300",
              isCollapsed && "p-2"
            )}
          >
            {isCollapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex justify-center">
                    <div className="size-2 rounded-full bg-accent" />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p className="font-medium">ISO 14064 Compliant</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              <>
                <p className="text-xs font-medium text-muted-foreground">
                  Compliance Status
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="size-2 rounded-full bg-accent" />
                  <span className="whitespace-nowrap text-sm font-medium text-accent">
                    ISO 14064 Compliant
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Collapse Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 z-50 size-6 rounded-full border border-border bg-sidebar shadow-md hover:bg-sidebar-accent"
        >
          {isCollapsed ? (
            <ChevronRight className="size-3.5" />
          ) : (
            <ChevronLeft className="size-3.5" />
          )}
          <span className="sr-only">
            {isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          </span>
        </Button>
      </aside>
    </TooltipProvider>
  )
}
