"use client"

import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Calendar, ChevronDown, Bell } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Search */}
      <div className="relative w-80">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search emissions, sites, reports..."
          className="h-9 bg-secondary/50 pl-9 border-transparent focus-visible:border-primary"
        />
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-4">
        {/* Date Range Picker */}
        <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm transition-colors hover:bg-secondary">
          <Calendar className="size-4 text-muted-foreground" />
          <span className="font-medium">May 2026</span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>

        {/* Notifications */}
        <button className="relative flex size-9 items-center justify-center rounded-lg border border-border bg-secondary/50 transition-colors hover:bg-secondary">
          <Bell className="size-4 text-muted-foreground" />
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            3
          </span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 px-3 py-1.5">
          <Avatar className="size-7">
            <AvatarImage src="/avatar.png" alt="User" />
            <AvatarFallback className="bg-primary text-xs text-primary-foreground">
              JM
            </AvatarFallback>
          </Avatar>
          <div className="hidden lg:block">
            <p className="text-sm font-medium leading-none">John Mitchell</p>
            <p className="text-xs text-muted-foreground">Emissions Lead</p>
          </div>
          <ChevronDown className="size-4 text-muted-foreground" />
        </div>
      </div>
    </header>
  )
}
