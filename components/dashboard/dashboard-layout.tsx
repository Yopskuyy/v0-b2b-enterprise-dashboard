"use client"

import { ReactNode } from "react"
import { SidebarProvider, useSidebar } from "./sidebar-context"
import { DashboardSidebar } from "./sidebar"
import { cn } from "@/lib/utils"

function DashboardContent({ children }: { children: ReactNode }) {
  const { isCollapsed } = useSidebar()

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div
        className={cn(
          "transition-all duration-300 ease-in-out",
          isCollapsed ? "pl-[72px]" : "pl-64"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardContent>{children}</DashboardContent>
    </SidebarProvider>
  )
}
