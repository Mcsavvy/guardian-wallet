import type React from "react"
import { DashboardNav } from "@/components/dashboard-nav"
import { MobileNav } from "@/components/mobile-nav"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <DashboardNav />
      <main className="min-h-screen bg-background md:ml-64 md:pb-0 pb-20">
        {children}
      </main>
      <MobileNav />
    </div>
  )
}
