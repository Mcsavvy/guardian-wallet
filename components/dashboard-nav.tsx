"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, History, Settings, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

export function DashboardNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/guardians", label: "Guardians", icon: Users },
    { href: "/dashboard/transactions", label: "Transactions", icon: History },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ]

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-border/40 bg-card/50 backdrop-blur-xl md:block">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-border/40 px-6">
          <Image src="/guardian-wallet-logo.png" alt="Guardian Wallet" width={32} height={32} className="rounded-lg" />
          <span className="text-lg font-semibold">Guardian Wallet</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive && "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-border/40 p-4">
          <div className="flex items-center gap-2 rounded-lg bg-primary/10 p-3">
            <Shield className="h-5 w-5 text-primary" />
            <div className="flex-1">
              <p className="text-xs font-medium text-primary">Protected</p>
              <p className="text-xs text-muted-foreground">3 Guardians Active</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
